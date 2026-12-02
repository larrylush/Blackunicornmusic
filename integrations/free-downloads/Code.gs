// Set PACKAGE_URLS in Script Properties to a JSON object keyed by collection/mac,
// collection/windows and ear/mac. Include only verified public release ZIP URLs.
function doPost(event) {
  function reply(value) {
    return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
  }
  const p = event.parameter;
  const email = String(p.email || '').trim();
  const key = p.product + '/' + p.platform;
  if (!['collection/mac','collection/windows','ear/mac'].includes(key) ||
      !/^[a-z0-9][^\s@]*@[^\s@]+\.[^\s@]+$/i.test(email) || email.length > 254 || p.website) {
    return reply({error:'Please check your email and platform.'});
  }
  const packages = JSON.parse(PropertiesService.getScriptProperties().getProperty('PACKAGE_URLS') || '{}');
  const url = packages[key];
  if (!url || !/^https:\/\//.test(url)) return reply({error:'This package is not available yet.'});
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return reply({error:'Please try again in a moment.'});
  let row, sheet;
  try {
    sheet = SpreadsheetApp.openById('1M2OUcC7FpXXL3SC4KqFEN7jGZJUly0EUraGMNopfgQI').getSheetByName('Free Downloads');
    const cache = CacheService.getScriptCache();
    const cacheKey = Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,email.toLowerCase()+'|'+key+'|'+p.updates));
    if (cache.get(cacheKey)) return reply({url:url});
    sheet.appendRow([new Date(),email,p.product,p.platform,p.updates === 'yes',Utilities.getUuid(),'Link available']);
    row = sheet.getLastRow();
    SpreadsheetApp.flush();
    cache.put(cacheKey,'1',600);
  } finally { lock.releaseLock(); }
  try {
    MailApp.sendEmail({to:email,subject:'Your Black Unicorn Audio download',body:'Here is your '+(p.product==='ear'?'Ear & Gear Protection':'Unicorn Art Collection')+' download for '+p.platform+':\n\n'+url,name:'Black Unicorn Audio'});
    sheet.getRange(row,7).setValue('Email sent');
  } catch (error) {
    sheet.getRange(row,7).setValue('Email unavailable');
    return reply({url:url,emailFailed:true});
  }
  return reply({url:url});
}
