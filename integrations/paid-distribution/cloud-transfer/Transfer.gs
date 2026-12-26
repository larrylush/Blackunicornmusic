const BUNDLE_FILES = [
  {
    "key": "mps/bonus-collection-mac",
    "filename": "Unicorn_Art_Collection_Mac.pkg",
    "bytes": 52337874
  },
  {
    "key": "mps/bonus-collection-manual",
    "filename": "Unicorn_Art_Collection_User_Guide_Dark.pdf",
    "bytes": 2627459
  },
  {
    "key": "mps/bonus-collection-windows",
    "filename": "Unicorn-Collection-Windows-x64.zip",
    "bytes": 11629916
  },
  {
    "key": "mps/bonus-ear-mac",
    "filename": "Ear_and_Gear_Mac.pkg",
    "bytes": 12886084
  },
  {
    "key": "mps/bonus-ear-manual",
    "filename": "Ear_and_Gear_Protection_User_Guide.pdf",
    "bytes": 2167044
  },
  {
    "key": "mps/illustrated-manual",
    "filename": "MPS_Illustrated_Manual.pdf",
    "bytes": 9522281
  },
  {
    "key": "mps/install-guide",
    "filename": "Black_Unicorn_Audio_Installation_Guide.pdf",
    "bytes": 61534
  },
  {
    "key": "mps/mac",
    "filename": "Modern_Producer_Strategies_Mac.pkg",
    "bytes": 60820354
  },
  {
    "key": "mps/user-manual",
    "filename": "MPS_User_and_Installation_Manual.pdf",
    "bytes": 100432
  },
  {
    "key": "mps/web",
    "filename": "MPS-Mobile-Web.zip",
    "bytes": 11192344
  }
];

// Run in a new private Apps Script project, never the existing free-download project.
const TRANSFER_ORIGIN = 'https://black-unicorn-transfer-staging.blackunirecords.workers.dev';
const TRANSFER_CHUNK = 8 * 1024 * 1024;
function transferBundle() {
  const started = Date.now();
  const lock=LockService.getScriptLock();
  if (!lock.tryLock(1000)) throw new Error('Already running; wait for it to finish');
  try {
    const p=PropertiesService.getScriptProperties();
    const folderId=p.getProperty('BUNDLE_FOLDER_ID');
    const secret=p.getProperty('TRANSFER_SECRET');
    if (!folderId || !secret || secret.length<32) throw new Error('Configure BUNDLE_FOLDER_ID and TRANSFER_SECRET first');
    const folder=DriveApp.getFolderById(folderId);
    if(folder.getName()!=='Complete Christmas Bundle') throw new Error('Wrong source folder; no upload started');
    for (const f of BUNDLE_FILES) {
      if(Date.now()-started > 240000) { console.log('Paused safely; run transferBundle again to resume.'); return; }
      const q='?key='+encodeURIComponent(f.key);
      const status=transferRequest_('/status'+q,'get',secret);
      if(status.complete) { console.log('Already verified: '+f.filename); continue; }
      if(status.conflict) throw new Error('Existing R2 object conflict: '+f.filename+'; no overwrite');
      const it=folder.getFilesByName(f.filename); const candidates=[];
      while(it.hasNext()) { const file=it.next(); if(file.getSize()===f.bytes) candidates.push(file); }
      if(candidates.length!==1) throw new Error('Expected exactly one matching source file: '+f.filename);
      const file=candidates[0]; const count=Math.ceil(f.bytes/TRANSFER_CHUNK);
      for(let part=1;part<=count;part++) {
        if(status.parts.includes(part)) continue;
        if(Date.now()-started > 240000) { console.log('Paused at '+f.filename+'; run transferBundle again to resume.'); return; }
        const start=(part-1)*TRANSFER_CHUNK, end=Math.min(f.bytes,start+TRANSFER_CHUNK)-1;
        // Request bytes from the authorized Google Drive API only. No abuse acknowledgement or warning override.
        const res=UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(file.getId())+'?alt=media',{
          method:'get',headers:{Authorization:'Bearer '+ScriptApp.getOAuthToken(),Range:'bytes='+start+'-'+end},followRedirects:false,muteHttpExceptions:true
        });
        const code=res.getResponseCode();
        if(code!==206 && !(code===200 && start===0 && end===f.bytes-1)) throw new Error('Drive refused or did not support range for '+f.filename+' (HTTP '+code+'); stopped without bypassing restrictions');
        if(code===206) {
          const hs=res.getAllHeaders(); const h=Object.keys(hs).find(k=>k.toLowerCase()==='content-range');
          if(!h || String(hs[h])!=='bytes '+start+'-'+end+'/'+f.bytes) throw new Error('Unexpected range: '+f.filename);
        }
        transferRequest_('/chunk'+q+'&part='+part,'put',secret,res.getBlob());
        console.log('Transferred '+f.filename+' ['+part+'/'+count+']');
      }
      const final=transferRequest_('/finish'+q,'post',secret);
      if(!final.complete) throw new Error('Not verified: '+f.filename);
      console.log('VERIFIED: '+f.filename+' SHA-256 '+final.sha256);
    }
    const summary=transferRequest_('/manifest','get',secret);
    console.log('Cloud-to-cloud transfer complete: '+summary.verified+' of '+summary.expected+' verified non-EXE files.');
  } finally { lock.releaseLock(); }
}
function transferRequest_(path,method,secret,blob) {
  const opts={method:method,headers:{Authorization:'Bearer '+secret},followRedirects:false,muteHttpExceptions:true};
  if(blob!==undefined) { opts.payload=blob; opts.contentType='application/octet-stream'; }
  const r=UrlFetchApp.fetch(TRANSFER_ORIGIN+path,opts);
  let data; try {data=JSON.parse(r.getContentText());} catch (_) {throw new Error('Transfer service HTTP '+r.getResponseCode());}
  if(r.getResponseCode()<200 || r.getResponseCode()>=300) throw new Error(data.error||'Transfer service HTTP '+r.getResponseCode());
  return data;
}
