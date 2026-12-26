// Temporary, authenticated, upload-only worker. No customer downloads or payment routes.
import { CATALOG } from './catalog.mjs';
const CHUNK = 8 * 1024 * 1024;
const utf8 = new TextEncoder();
const json = (body,status=200) => Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex'}});
const hex = buffer => Array.from(new Uint8Array(buffer),n=>n.toString(16).padStart(2,'0')).join('');
const checksum = f => Uint8Array.from(f.sha256.match(/../g),s=>parseInt(s,16)).buffer;
const count = f => Math.ceil(f.bytes / CHUNK);
const partSize = (f,n) => Math.min(CHUNK, f.bytes-(n-1)*CHUNK);
const partKey = (f,n) => `transfer-staging/${f.key}/${f.sha256.slice(0,16)}/part-${n}`;
const parts = f => Array.from({length:count(f)},(_,i)=>partKey(f,i+1));
async function allowed(request,secret) {
  const auth=request.headers.get('Authorization') || '';
  if(typeof secret!=='string' || secret.length<32 || !auth.startsWith('Bearer ') || auth.length>512) return false;
  const [a,b]=await Promise.all([auth.slice(7),secret].map(async value=>new Uint8Array(await crypto.subtle.digest('SHA-256',utf8.encode(value)))));
  let diff=0; for(let i=0;i<a.length;i++) diff|=a[i]^b[i]; return diff===0;
}
function verified(object,f) { return object?.size===f.bytes && object.checksums?.sha256 && hex(object.checksums.sha256)===f.sha256; }
async function status(bucket,f) {
  const existing=await bucket.head(f.objectKey);
  if(existing) return {complete:!!verified(existing,f),conflict:!verified(existing,f),parts:[]};
  const received=[];
  for(let n=1;n<=count(f);n++) { const obj=await bucket.head(partKey(f,n)); if(obj?.size===partSize(f,n)) received.push(n); }
  return {complete:false,conflict:false,parts:received};
}
async function boundedBody(request,expected) {
  if(!request.body) return null;
  const reader=request.body.getReader(), out=new Uint8Array(expected); let offset=0;
  try { for(;;) { const {value,done}=await reader.read(); if(done)break; if(offset+value.byteLength>expected) { await reader.cancel(); return null; } out.set(value,offset); offset+=value.byteLength; } }
  finally { reader.releaseLock(); }
  return offset===expected?out:null;
}
function basicMagic(f,bytes) {
  const first=hex(bytes.slice(0,5));
  if(f.filename.endsWith('.pkg')) return first.startsWith('78617221'); // flat macOS XAR
  if(f.filename.endsWith('.pdf')) return first.startsWith('255044462d'); // %PDF-
  return f.filename.endsWith('.zip') && first.startsWith('504b0304'); // nonempty ZIP
}
function contentType(f) { return f.filename.endsWith('.pdf')?'application/pdf':f.filename.endsWith('.zip')?'application/zip':'application/octet-stream'; }
export function createHandler(makeStream = length => new FixedLengthStream(length), catalog = CATALOG) {
  const files = new Map(catalog.map(f => [f.key, f]));
  return async (request, env) => {
    if (!await allowed(request,env.TRANSFER_SECRET)) return json({error:'Unauthorized'},401);
    const u=new URL(request.url), bucket=env.DOWNLOADS;
    try {
      if(u.pathname==='/manifest' && request.method==='GET') {
        const manifest={}; for(const f of catalog) if(verified(await bucket.head(f.objectKey),f)) manifest[f.key]={objectKey:f.objectKey,filename:f.filename};
        return json({manifest,verified:Object.keys(manifest).length,expected:catalog.length});
      }
      const f=files.get(u.searchParams.get('key'));
      if(!f) return json({error:'Unknown or held release file'},404);
      if(u.pathname==='/status' && request.method==='GET') return json(await status(bucket,f));
      if(u.pathname==='/chunk' && request.method==='PUT') {
        const n=Number(u.searchParams.get('part'));
        if(!Number.isInteger(n) || n<1 || n>count(f)) return json({error:'Invalid part'},400);
        if(await bucket.head(f.objectKey)) return json({error:'Final object already exists'},409);
        const bytes=await boundedBody(request,partSize(f,n));
        if(!bytes) return json({error:'Incorrect part size'},400);
        if(n===1 && !basicMagic(f,bytes)) return json({error:'Unexpected file format'},422);
        await bucket.put(partKey(f,n),bytes);
        return json({part:n,bytes:bytes.byteLength},201);
      }
      if(u.pathname==='/finish' && request.method==='POST') {
        const s=await status(bucket,f);
        if(s.complete) return json({complete:true,filename:f.filename,sha256:f.sha256});
        if(s.conflict) return json({error:'Existing object has no matching verified checksum; no overwrite'},409);
        if(s.parts.length!==count(f)) return json({error:'Missing parts',parts:s.parts},409);
        const stream=makeStream(f.bytes), writer=stream.writable.getWriter();
        const produce=(async()=>{
          try {
            for(let n=1;n<=count(f);n++) {
              const obj=await bucket.get(partKey(f,n));
              if(!obj?.body || obj.size!==partSize(f,n)) throw Error('Part missing');
              const reader=obj.body.getReader(); let total=0;
              try { for(;;) { const {value,done}=await reader.read(); if(done)break; total+=value.byteLength; if(total>partSize(f,n)) throw Error('Part size'); await writer.write(value); } }
              finally { reader.releaseLock(); }
              if(total!==partSize(f,n)) throw Error('Part size');
            }
            await writer.close();
          } catch(e) { try { await writer.abort(e); } catch {} throw e; }
        })();
        try {
          await Promise.all([bucket.put(f.objectKey,stream.readable,{sha256:checksum(f),onlyIf:new Headers({'If-None-Match':'*'}),httpMetadata:{contentType:contentType(f)},customMetadata:{source:'christmas-bundle',sha256:f.sha256}}),produce]);
          if(!verified(await bucket.head(f.objectKey),f)) throw Error('Verification failed');
        } catch(e) {
          try { await writer.abort(e); } catch {}
          // Clear only reproducible temporary chunk objects; the original Drive file and any preexisting final object are untouched.
          try { await bucket.delete(parts(f)); } catch {}
          return json({error:'Final integrity check or transfer failed; re-run to fetch fresh chunks. No unverified manifest entry created.'},422);
        }
        try { await bucket.delete(parts(f)); } catch {} // only temporary data; final file already verified
        return json({complete:true,filename:f.filename,bytes:f.bytes,sha256:f.sha256},201);
      }
      return json({error:'Unsupported route or method'},405);
    } catch { return json({error:'Temporary transfer service error'},503); }
  };
}
export default {fetch:createHandler()};
