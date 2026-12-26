import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createHandler } from './worker.mjs';
import { CATALOG } from './catalog.mjs';
import { readFileSync } from 'node:fs';
const CHUNK=8*1024*1024;
const bytes=new Uint8Array(CHUNK+7).fill(77);bytes.set(new TextEncoder().encode('%PDF-'));
const sha=b=>createHash('sha256').update(b).digest('hex');
const f={key:'mps/user-manual',filename:'Test.pdf',bytes:bytes.length,sha256:sha(bytes),objectKey:'paid/mps/user-manual/test/Test.pdf'};
function fixture(){
 const map=new Map(), actions=[];
 const bucket={
  async head(key){const v=map.get(key);return v?{size:v.bytes.length,checksums:v.checksums}:null},
  async get(key){const v=map.get(key);return v?{size:v.bytes.length,body:new Response(v.bytes).body}:null},
  async put(key,value,opts={}){const data=value instanceof Uint8Array?new Uint8Array(value):new Uint8Array(await new Response(value).arrayBuffer());if(opts.onlyIf&&map.has(key))return null;if(opts.sha256&&sha(data)!==Buffer.from(opts.sha256).toString('hex'))throw Error('checksum mismatch');map.set(key,{bytes:data,checksums:opts.sha256?{sha256:opts.sha256}:{}});actions.push(['put',key]);return this.head(key)},
  async delete(keys){for(const key of [].concat(keys)){map.delete(key);actions.push(['delete',key]);}}
 };
 const env={TRANSFER_SECRET:'z'.repeat(48),DOWNLOADS:bucket}; const handler=createHandler(()=>new TransformStream(),[f]);
 const call=(path,method='GET',body,token=env.TRANSFER_SECRET)=>handler(new Request('https://example.invalid'+path,{method,headers:{Authorization:'Bearer '+token},...(body?{body}:{})}),env);
 const q='?key='+encodeURIComponent(f.key);
 const put=(n,b)=>call('/chunk'+q+'&part='+n,'PUT',b);
 return {call,q,put,map,actions,bucket};
}
test('transfer catalog is exactly the approved non-EXE release set',()=>{
 const expected=JSON.parse(readFileSync(new URL('../release-catalog.json',import.meta.url)));assert.deepEqual(CATALOG,expected);assert.equal(CATALOG.length,10);assert.ok(CATALOG.every(x=>!x.filename.endsWith('.exe')));
});
test('unauthorized and unknown paid/held paths are rejected',async()=>{const x=fixture();assert.equal((await x.call('/manifest','GET',undefined,'bad')).status,401);assert.equal((await x.call('/status?key=mps/windows')).status,404);assert.equal((await x.call('/chunk?key=ear/mac&part=1','PUT',new Uint8Array([0]))).status,404);assert.equal(x.map.size,0)});
test('strict chunk size, format, part bounds and incomplete finish',async()=>{const x=fixture();assert.equal((await x.put(3,new Uint8Array(1))).status,400);assert.equal((await x.put(1,new Uint8Array(1))).status,400);assert.equal((await x.put(1,new Uint8Array(CHUNK))).status,422);assert.equal((await x.call('/finish'+x.q,'POST')).status,409);assert.equal(x.map.size,0)});
test('resumable transfer accepts only checksum-verified final object, cleans chunks and returns manifest',async()=>{const x=fixture();assert.equal((await x.put(1,bytes.slice(0,CHUNK))).status,201);const s=await(await x.call('/status'+x.q)).json();assert.deepEqual(s.parts,[1]);assert.equal((await x.put(2,bytes.slice(CHUNK))).status,201);const done=await x.call('/finish'+x.q,'POST');assert.equal(done.status,201);assert.deepEqual(x.map.get(f.objectKey).bytes,bytes);assert.equal(x.map.size,1);const manifest=await(await x.call('/manifest')).json();assert.equal(manifest.verified,1);assert.deepEqual(manifest.manifest[f.key],{objectKey:f.objectKey,filename:f.filename});assert.equal((await x.put(1,bytes.slice(0,CHUNK))).status,409);assert.equal((await x.call('/finish'+x.q,'POST')).status,200)});
test('tampered data cannot become a final manifest entry; temporary chunks reset',async()=>{const x=fixture();await x.put(1,bytes.slice(0,CHUNK));await x.put(2,new Uint8Array(7));assert.equal((await x.call('/finish'+x.q,'POST')).status,422);assert.equal(x.map.size,0);assert.equal((await(await x.call('/manifest')).json()).verified,0)});
test('existing unverified object is never overwritten or exposed',async()=>{const x=fixture();await x.bucket.put(f.objectKey,bytes);const s=await(await x.call('/status'+x.q)).json();assert.equal(s.conflict,true);assert.equal((await x.call('/finish'+x.q,'POST')).status,409);assert.equal((await(await x.call('/manifest')).json()).verified,0);assert.equal(x.map.size,1)});
