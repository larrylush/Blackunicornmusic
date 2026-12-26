import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const source = readFileSync(new URL('../free-downloads/Code.gs', import.meta.url), 'utf8');
const origin = 'https://downloads.example.invalid';
const fakeURL = origin + '/d/abc.'+'x'.repeat(43);
const expiresAt = new Date(Date.now()+172800000).toISOString();
function fixture(overrides={}) {
  const props = {PILOT_ONLY:'true',PILOT_TEST_EMAIL:'tester@example.invalid',EXPIRING_PACKAGE_KEYS:'["ear/mac"]',DOWNLOAD_WORKER_ORIGIN:origin,
    DOWNLOAD_ISSUE_SECRET:'secret'.repeat(8),FREE_DOWNLOAD_SHEET_ID:'pilot-sheet',PACKAGE_URLS:'{"ear/mac":"https://legacy.example.invalid/ear","collection/mac":"https://legacy.example.invalid/collection"}',...overrides};
  const cache = new Map(), rows=[], emails=[], fetches=[], spreadsheetIds=[];
  let status=201, mailError=false;
  const sheet={appendRow:r=>rows.push(r),getLastRow:()=>rows.length,getRange:()=>({setValue:()=>{}})};
  const context = vm.createContext({PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]})},
    ContentService:{MimeType:{JSON:'json'},createTextOutput:s=>({setMimeType:()=>JSON.parse(s)})},
    LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock:()=>{}})},
    SpreadsheetApp:{openById:id=>{spreadsheetIds.push(id);return {getSheetByName:()=>sheet}},flush:()=>{}},
    CacheService:{getScriptCache:()=>({get:k=>cache.get(k),put:(k,v)=>cache.set(k,v)})},
    Utilities:{DigestAlgorithm:{SHA_256:'sha256'},computeDigest:(alg,s)=>createHash(alg).update(s).digest(),base64EncodeWebSafe:b=>Buffer.from(b).toString('base64url'),getUuid:()=> 'fixture-uuid'},
    UrlFetchApp:{fetch:(url,opts)=>{fetches.push({url,opts});return {getResponseCode:()=>status,getContentText:()=>JSON.stringify({url:fakeURL,expiresAt})}}},
    MailApp:{sendEmail:d=>{if(mailError)throw Error('mail failed');emails.push(d)}}});
  vm.runInContext(source,context);
  return {request:(fields={})=>context.doPost({parameter:{product:'ear',platform:'mac',email:'tester@example.invalid',updates:'no',...fields}}),rows,emails,fetches,spreadsheetIds,failWorker:()=>status=503,failMail:()=>mailError=true};
}
test('pilot issues authenticated link, records request and sends same URL',()=>{
  const f=fixture(), r=f.request(); assert.equal(r.url,fakeURL);assert.equal(r.expiresAt,expiresAt);
  assert.equal(f.fetches.length,1); assert.equal(f.fetches[0].url,origin+'/issue'); assert.match(f.fetches[0].opts.headers.Authorization,/^Bearer /);
  assert.equal(f.fetches[0].opts.followRedirects,false); assert.deepEqual(JSON.parse(f.fetches[0].opts.payload),{key:'ear/mac'});
  assert.equal(f.spreadsheetIds[0],'pilot-sheet');assert.equal(f.rows[0][4],false);assert.equal(f.emails.length,1);assert.match(f.emails[0].body,/48 hours/);assert.ok(f.emails[0].body.includes(fakeURL));assert.ok(f.emails[0].htmlBody.includes(fakeURL));
  assert.equal(f.request().url,fakeURL);assert.equal(f.rows.length,1);assert.equal(f.fetches.length,1);
});
test('pilot-only and fail-closed: no live data or permanent URL',()=>{
  const f=fixture();assert.ok(f.request({product:'collection'}).error);assert.equal(f.fetches.length,0);
  assert.ok(f.request({email:'invalid'}).error);assert.ok(f.request({email:'other@example.invalid'}).error);assert.ok(f.request({website:'spam'}).error);
  f.failWorker();assert.ok(f.request().error);assert.equal(f.emails.length,0);assert.equal(f.rows.length,0);
});
test('pilot requires separate sheet',()=>{
  const f=fixture({FREE_DOWNLOAD_SHEET_ID:''});assert.ok(f.request().error);assert.equal(f.fetches.length,0);assert.equal(f.spreadsheetIds.length,0);
});
test('legacy route unchanged unless explicitly selected',()=>{
  const f=fixture({PILOT_ONLY:'false',EXPIRING_PACKAGE_KEYS:'[]'});const r=f.request();assert.equal(r.url,'https://legacy.example.invalid/ear');assert.equal(r.expiresAt,undefined);assert.equal(f.fetches.length,0);assert.equal(f.emails.length,1);assert.ok(!f.emails[0].body.includes('48 hours'));
});
test('email failure leaves download available and retry reports failure',()=>{
  const f=fixture();f.failMail();const r=f.request();assert.equal(r.emailFailed,true);assert.equal(r.url,fakeURL);assert.equal(f.request().emailFailed,true);assert.equal(f.fetches.length,1);
});
