import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHandler } from './worker.mjs';

const base = 'https://downloads.example.invalid';
const key = 'mps/mac';
const file = { objectKey:'paid/mps/mac/2026-12-23-835ba524/Modern_Producer_Strategies_Mac.pkg', filename:'Modern_Producer_Strategies_Mac.pkg' };
const bytes = new TextEncoder().encode('test installer fixture, not an actual binary');
function fixture() {
  let clock = 1760000000;
  let etag = 'fixture123';
  let missing = false;
  const handler = createHandler(() => clock);
  const env = {
    ISSUE_SECRET:'i'.repeat(48), TOKEN_SECRET:'s'.repeat(48), PUBLIC_BASE_URL:base,
    PACKAGE_MANIFEST:JSON.stringify({[key]:file}),
    DOWNLOADS: {
      async head(k) { return !missing && k === file.objectKey ? {size:bytes.length,etag} : null; },
      async get(k, {onlyIf,range}={}) {
        const obj = await this.head(k); if (!obj) return null;
        if (onlyIf?.etagMatches !== etag) return obj;
        const body = range ? bytes.slice(range.offset,range.offset+range.length) : bytes;
        return {...obj,body:new Response(body).body};
      }
    }
  };
  const call = (path,options={})=>handler(new Request(new URL(path,base),options),env);
  const issue = (requested=key, secret=env.ISSUE_SECRET)=>call('/issue',{method:'POST',headers:{Authorization:'Bearer '+secret,'Content-Type':'application/json'},body:JSON.stringify({key:requested})});
  return {call,issue,env,advance:n=>clock+=n,replace:()=>etag='changed',remove:()=>missing=true};
}

test('unauthorized and free package issuance rejected', async()=>{
  const {issue,call}=fixture();
  assert.equal((await issue(key,'wrong')).status,401);
  assert.equal((await call('/issue',{method:'POST'})).status,401);
  assert.equal((await issue('ear/mac')).status,400);
  assert.equal((await issue('mps/windows')).status,404);
  assert.equal((await call('/issue')).status,405);
});
test('unique 48-hour links, correct attachment and bytes',async()=>{
  const f=fixture();
  const response=await f.issue(); assert.equal(response.status,201);
  const a=await response.json(), b=await (await f.issue()).json();
  assert.notEqual(a.url,b.url); assert.equal(Date.parse(a.expiresAt), (1760000000+172800)*1000);
  assert.equal(new URL(a.url).origin,base);
  const get=await f.call(a.url); assert.equal(get.status,200); assert.equal(get.headers.get('Content-Disposition'),'attachment; filename="Modern_Producer_Strategies_Mac.pkg"');
  assert.equal(get.headers.get('Cache-Control'),'private, no-store'); assert.deepEqual(new Uint8Array(await get.arrayBuffer()),bytes);
  const head=await f.call(a.url,{method:'HEAD'}); assert.equal(head.status,200); assert.equal(await head.text(),'');
  assert.equal((await f.call(a.url)).status,200);
});
test('tampered, malformed and direct object URLs rejected',async()=>{
  const f=fixture(), {url}=await (await f.issue()).json();
  const i=url.lastIndexOf('.')+1, tampered=url.slice(0,i)+(url[i]==='A'?'B':'A')+url.slice(i+1);
  assert.equal((await f.call(tampered)).status,403);
  assert.equal((await f.call('/d/not-a-token')).status,403);
  assert.equal((await f.call('/'+file.objectKey)).status,404);
  assert.equal((await f.call(url,{method:'PUT'})).status,405);
});
test('expires at exact boundary; surviving link can be resumed until then',async()=>{
  const f=fixture(), {url}=await (await f.issue()).json();
  f.advance(172799); assert.equal((await f.call(url)).status,200);
  f.advance(1); assert.equal((await f.call(url)).status,410);
  assert.equal((await f.call(url,{method:'HEAD'})).status,410);
});
test('range and resume headers, suffix, invalid range, If-Range',async()=>{
  const f=fixture(), {url}=await (await f.issue()).json();
  let r=await f.call(url,{headers:{Range:'bytes=2-5'}}); assert.equal(r.status,206);
  assert.equal(r.headers.get('Content-Range'),`bytes 2-5/${bytes.length}`); assert.deepEqual(new Uint8Array(await r.arrayBuffer()),bytes.slice(2,6));
  r=await f.call(url,{headers:{Range:'bytes=-5'}}); assert.deepEqual(new Uint8Array(await r.arrayBuffer()),bytes.slice(-5));
  r=await f.call(url,{headers:{Range:'bytes=9999-'}}); assert.equal(r.status,416);
  r=await f.call(url,{headers:{Range:'bytes=2-5','If-Range':'"wrong"'}}); assert.equal(r.status,200);
  r=await f.call(url,{headers:{Range:'bytes=2-5','If-Range':'"fixture123"'}}); assert.equal(r.status,206);
});
test('missing or replaced installer fails closed',async()=>{
  const f=fixture(), {url}=await (await f.issue()).json();
  f.replace(); assert.equal((await f.call(url)).status,404); assert.equal((await f.call(url,{method:'HEAD'})).status,404);
  f.remove(); assert.equal((await f.issue()).status,404);
});
test('invalid manifest, equal secrets and oversized body rejected',async()=>{
  const f=fixture();
  f.env.PACKAGE_MANIFEST=JSON.stringify({[key]:{...file,objectKey:'free/mps/mac/file.pkg'}}); assert.equal((await f.issue()).status,404);
  f.env.TOKEN_SECRET=f.env.ISSUE_SECRET; assert.equal((await f.issue()).status,503);
  f.env.TOKEN_SECRET='s'.repeat(48);
  const r=await f.call('/issue',{method:'POST',headers:{Authorization:'Bearer '+f.env.ISSUE_SECRET,'Content-Type':'application/json'},body:'x'.repeat(1025)}); assert.equal(r.status,413);
});

test('paid staging will not issue an unapproved Windows executable',async()=>{
  const f=fixture();
  f.env.PACKAGE_MANIFEST=JSON.stringify({'mps/windows':{objectKey:'paid/mps/windows/test/installer.exe',filename:'installer.exe'}});
  assert.equal((await f.issue('mps/windows')).status,404);
});
test('manuals must be issued as PDFs and cannot point to installer paths',async()=>{
  const f=fixture();
  f.env.PACKAGE_MANIFEST=JSON.stringify({'mps/user-manual':{objectKey:'paid/mps/user-manual/test/wrong.pkg',filename:'wrong.pkg'}});
  assert.equal((await f.issue('mps/user-manual')).status,404);
});
