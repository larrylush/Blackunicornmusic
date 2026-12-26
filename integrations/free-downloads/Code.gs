// Set PACKAGE_URLS in Script Properties to a JSON object keyed by collection/mac,
// collection/windows and ear/mac. Include only verified public release ZIP URLs.
// Pilot configuration is read from private Script Properties, never the website.
// EXPIRING_PACKAGE_KEYS: JSON array, e.g. ["ear/mac"]. Default [] preserves legacy delivery.
// PILOT_ONLY=true blocks all other packages and requires PILOT_TEST_EMAIL (use a separate test deployment).
// DOWNLOAD_WORKER_ORIGIN and DOWNLOAD_ISSUE_SECRET are required for pilot keys.
// FREE_DOWNLOAD_SHEET_ID allows a separate pilot spreadsheet with a Free Downloads tab.
function doPost(event) {
  function reply(value) {
    return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
  }
  const p = event?.parameter ?? {};
  const email = String(p.email || '').trim();
  const key = p.product + '/' + p.platform;
  const props = PropertiesService.getScriptProperties();
  const pilotOnly = props.getProperty('PILOT_ONLY') === 'true';
  const pilotEmail = (props.getProperty('PILOT_TEST_EMAIL') || '').trim().toLowerCase();
  if (pilotOnly && (!pilotEmail || email.toLowerCase() !== pilotEmail)) return reply({error:'Pilot access is restricted.'});
  let pilotKeys, packages;
  try {
    pilotKeys = JSON.parse(props.getProperty('EXPIRING_PACKAGE_KEYS') || '[]');
    packages = JSON.parse(props.getProperty('PACKAGE_URLS') || '{}');
    if (!Array.isArray(pilotKeys) || !packages || typeof packages !== 'object') throw new Error();
  } catch (_) { return reply({error:'Download configuration unavailable.'}); }
  const expiring = pilotKeys.includes(key);
  const allowedLegacy = ['collection/mac','collection/windows','ear/mac'];
  const allowedPilot = ['collection/mac','collection/windows','ear/mac','ear/windows'];
  if (!(expiring ? allowedPilot : allowedLegacy).includes(key) || (pilotOnly && !expiring) ||
      !/^[a-z0-9][^\s@]*@[^\s@]+\.[^\s@]+$/i.test(email) || email.length > 254 || p.website) {
    return reply({error:'Please check your email and platform.'});
  }
  if (!expiring && (!packages[key] || !/^https:\/\//.test(packages[key]))) {
    return reply({error:'This package is not available yet.'});
  }
  const sheetId = props.getProperty('FREE_DOWNLOAD_SHEET_ID');
  if (pilotOnly && !sheetId) return reply({error:'Test spreadsheet not configured.'});
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return reply({error:'Please try again in a moment.'});
  let row, sheet, delivery;
  try {
    sheet = SpreadsheetApp.openById(sheetId || '1M2OUcC7FpXXL3SC4KqFEN7jGZJUly0EUraGMNopfgQI').getSheetByName('Free Downloads');
    if (!sheet) throw new Error();
    const cache = CacheService.getScriptCache();
    const cacheKey = 'delivery-v2:' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,email.toLowerCase()+'|'+key+'|'+p.updates+'|'+expiring));
    const previous = cache.get(cacheKey);
    if (previous) {
      try {
        const last = JSON.parse(previous);
        if (last.url && (!expiring || Date.parse(last.expiresAt) > Date.now())) return reply(last);
      } catch (_) { /* Ignore stale cache records. */ }
    }
    // Fail closed on pilot errors; never substitute a permanent Drive URL for an expiring link.
    delivery = expiring ? issueExpiringLink_(props, key) : {url:packages[key]};
    sheet.appendRow([new Date(),email,p.product,p.platform,p.updates === 'yes',Utilities.getUuid(),'Link available']);
    row = sheet.getLastRow();
    SpreadsheetApp.flush();
    try {
      MailApp.sendEmail(downloadEmail(email, p.product, p.platform, delivery.url, delivery.expiresAt));
      sheet.getRange(row,7).setValue('Email sent');
    } catch (error) {
      sheet.getRange(row,7).setValue('Email unavailable');
      delivery.emailFailed = true;
    }
    cache.put(cacheKey,JSON.stringify(delivery),600);
  } catch (_) { return reply({error:'Your download could not be prepared. Please try again.'}); }
  finally { lock.releaseLock(); }
  return reply(delivery);
}

// Run only from the editor of the separate pilot Script project; it sends one test email.
function runPilotTest() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('PILOT_ONLY') !== 'true') throw new Error('Pilot-only mode required');
  const result = JSON.parse(doPost({parameter:{product:'ear',platform:'mac',email:props.getProperty('PILOT_TEST_EMAIL'),updates:'no'}}).getContent());
  if (!result.url || !result.expiresAt || result.emailFailed) throw new Error('Pilot failed or email not delivered');
  console.log('Pilot link issued; check your test inbox. Expiry: ' + result.expiresAt);
}

function issueExpiringLink_(props, key) {
  const origin = props.getProperty('DOWNLOAD_WORKER_ORIGIN') || '';
  const secret = props.getProperty('DOWNLOAD_ISSUE_SECRET') || '';
  if (!/^https:\/\/[a-z0-9.-]+$/i.test(origin) || secret.length < 32) throw new Error('Pilot configuration missing');
  const response = UrlFetchApp.fetch(origin + '/issue', {
    method:'post', contentType:'application/json', payload:JSON.stringify({key:key}),
    headers:{Authorization:'Bearer ' + secret}, muteHttpExceptions:true, followRedirects:false
  });
  if (response.getResponseCode() !== 201) throw new Error('Could not issue download');
  const data = JSON.parse(response.getContentText());
  if (typeof data.url !== 'string' || !data.url.startsWith(origin + '/d/') ||
      !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]{43}$/.test(data.url.slice((origin + '/d/').length)) ||
      !Number.isFinite(Date.parse(data.expiresAt)) || Date.parse(data.expiresAt) <= Date.now()) throw new Error('Invalid delivery response');
  return {url:data.url, expiresAt:data.expiresAt};
}

function downloadEmail(email, productKey, platformKey, url, expiresAt) {
  const product = productKey === 'ear' ? 'Ear & Gear Protection' : 'Unicorn Art Collection';
  const platform = platformKey === 'mac' ? 'Mac' : 'Windows';
  const productHtml = product.replace(/&/g, '&amp;');
  const safeUrl = url.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const expiryText = expiresAt ? 'This personal download link is valid for 48 hours. If it expires, request a fresh link from the website.' : '';
  const body = 'Thanks for trying Black Unicorn Audio. Download ' + product + ' for ' + platform + ':\n' + url + '\n\n' + (expiryText ? expiryText + '\n\n' : '') + 'Come and hear the music behind the plug-ins.\nCatalogue: https://larrylush.github.io/Blackunicornmusic/catalogue.html\nStudio Stories: https://larrylush.github.io/Blackunicornmusic/studio-stories.html\n\nLarry Lush | Black Unicorn Records\nblackunirecords@gmail.com';
  return { to: email, name: 'Black Unicorn Audio', subject: 'Your Black Unicorn Audio download', body: body, htmlBody: `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#fff;color:#000;font-family:Arial,sans-serif"><tbody><tr><td align="center" style="padding:24px 16px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;text-align:left"><tbody><tr><td style="padding:0 0 18px;border-bottom:1px solid #000"><div style="font-size:10px;line-height:1.5;font-weight:bold;letter-spacing:1.4px;margin-bottom:13px">INDEPENDENT RECORD LABEL / ELECTRONIC ARTS</div><a href="https://larrylush.github.io/Blackunicornmusic/" target="_blank"><img src="https://larrylush.github.io/Blackunicornmusic/assets/images/black-unicorn-email-masthead.png" alt="BLACK UNICORN MUSIC" style="width:560px;max-width:100%"></a><p style="margin:14px 0 0;font-size:15px">Independent music. Without boundaries.</p></td></tr><tr><td style="padding:22px 0;font-size:16px;line-height:1.55"><h1 style="font-size:24px;margin:0 0 12px">Your download is ready</h1><p>Thanks for trying Black Unicorn Audio. Here’s your copy of ${productHtml} for ${platform}.</p><p style="margin:22px 0"><a style="display:inline-block;background:#111;color:#fff;padding:12px 20px;text-decoration:none;font-weight:bold" href="${safeUrl}">Download for ${platform}</a></p>${expiryText ? '<p>' + expiryText + '</p>' : ''}<p>While you’re here, come and hear the music behind the plug-ins. <a href="https://larrylush.github.io/Blackunicornmusic/catalogue.html">Explore the catalogue</a> or <a href="https://larrylush.github.io/Blackunicornmusic/studio-stories.html">read the Studio Stories</a> for a look behind the records.</p><p>Enjoy making some noise,<br>Larry</p></td></tr><tr><td bgcolor="#111111" style="background-color:#111111;color:#ffffff;padding:18px 20px;font-family:Arial,sans-serif;font-size:14px;line-height:1.55">
<div style="font-size:11px;font-weight:bold;letter-spacing:1.6px;margin-bottom:5px">BLACK UNICORN RECORDS</div>
<div style="font-size:21px;font-weight:bold;line-height:1.2">Larry Lush</div>
<div style="margin:5px 0 11px"><a href="mailto:blackunirecords@gmail.com" style="color:#ffffff;text-decoration:underline" target="_blank">blackunirecords@gmail.com</a></div>
<div style="font-weight:bold"><a href="https://larrylush.github.io/Blackunicornmusic/" style="color:#ffffff;text-decoration:underline" target="_blank">Website</a>  ·  <a href="https://larrylush.github.io/Blackunicornmusic/catalogue.html" style="color:#ffffff;text-decoration:underline" target="_blank">Catalogue</a>  ·  <a href="https://larrylush.bandcamp.com/" style="color:#ffffff;text-decoration:underline" target="_blank">Bandcamp</a></div>
<div style="margin-top:12px;font-size:12px;font-style:italic">Independent music. Without boundaries.</div>
</td></tr><tr><td style="padding:12px 0 0;color:#515151;font:11px/1.5 Arial,sans-serif">This email and any attachments are intended for the named recipient and may contain confidential information. If you received it in error, please reply to let us know and delete the message and any attachments. Please do not copy, forward or share its contents.</td></tr></tbody></table></td></tr></tbody></table>` };
}

