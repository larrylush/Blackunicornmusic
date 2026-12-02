// Set PACKAGE_URLS in Script Properties to a JSON object keyed by collection/mac,
// collection/windows and ear/mac. Include only verified public release ZIP URLs.
function doPost(event) {
  function reply(value) {
    return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
  }
  const p = event?.parameter ?? {};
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
    MailApp.sendEmail(downloadEmail(email, p.product, p.platform, url));
    sheet.getRange(row,7).setValue('Email sent');
  } catch (error) {
    sheet.getRange(row,7).setValue('Email unavailable');
    return reply({url:url,emailFailed:true});
  }
  return reply({url:url});
}

function downloadEmail(email, productKey, platformKey, url) {
  const product = productKey === 'ear' ? 'Ear & Gear Protection' : 'Unicorn Art Collection';
  const platform = platformKey === 'mac' ? 'Mac' : 'Windows';
  const productHtml = product.replace(/&/g, '&amp;');
  const safeUrl = url.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const body = 'Thanks for trying Black Unicorn Audio. Download ' + product + ' for ' + platform + ':\n' + url + '\n\nCome and hear the music behind the plug-ins.\nCatalogue: https://larrylush.github.io/Blackunicornmusic/catalogue.html\nStudio Stories: https://larrylush.github.io/Blackunicornmusic/studio-stories.html\n\nLarry Lush | Black Unicorn Records\nblackunirecords@gmail.com';
  return { to: email, name: 'Black Unicorn Audio', subject: 'Your Black Unicorn Audio download', body: body, htmlBody: `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#fff;color:#000;font-family:Arial,sans-serif"><tbody><tr><td align="center" style="padding:24px 16px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;text-align:left"><tbody><tr><td style="padding:0 0 18px;border-bottom:1px solid #000"><div style="font-size:10px;line-height:1.5;font-weight:bold;letter-spacing:1.4px;margin-bottom:13px">INDEPENDENT RECORD LABEL / ELECTRONIC ARTS</div><a href="https://larrylush.github.io/Blackunicornmusic/" target="_blank"><img src="https://larrylush.github.io/Blackunicornmusic/assets/images/black-unicorn-email-masthead.png" alt="BLACK UNICORN MUSIC" style="width:560px;max-width:100%"></a><p style="margin:14px 0 0;font-size:15px">Independent music. Without boundaries.</p></td></tr><tr><td style="padding:22px 0;font-size:16px;line-height:1.55"><h1 style="font-size:24px;margin:0 0 12px">Your download is ready</h1><p>Thanks for trying Black Unicorn Audio. Here’s your copy of ${productHtml} for ${platform}.</p><p style="margin:22px 0"><a style="display:inline-block;background:#111;color:#fff;padding:12px 20px;text-decoration:none;font-weight:bold" href="${safeUrl}">Download for ${platform}</a></p><p>While you’re here, come and hear the music behind the plug-ins. <a href="https://larrylush.github.io/Blackunicornmusic/catalogue.html">Explore the catalogue</a> or <a href="https://larrylush.github.io/Blackunicornmusic/studio-stories.html">read the Studio Stories</a> for a look behind the records.</p><p>Enjoy making some noise,<br>Larry</p></td></tr><tr><td bgcolor="#111111" style="background-color:#111111;color:#ffffff;padding:18px 20px;font-family:Arial,sans-serif;font-size:14px;line-height:1.55">
<div style="font-size:11px;font-weight:bold;letter-spacing:1.6px;margin-bottom:5px">BLACK UNICORN RECORDS</div>
<div style="font-size:21px;font-weight:bold;line-height:1.2">Larry Lush</div>
<div style="margin:5px 0 11px"><a href="mailto:blackunirecords@gmail.com" style="color:#ffffff;text-decoration:underline" target="_blank">blackunirecords@gmail.com</a></div>
<div style="font-weight:bold"><a href="https://larrylush.github.io/Blackunicornmusic/" style="color:#ffffff;text-decoration:underline" target="_blank">Website</a>  ·  <a href="https://larrylush.github.io/Blackunicornmusic/catalogue.html" style="color:#ffffff;text-decoration:underline" target="_blank">Catalogue</a>  ·  <a href="https://larrylush.bandcamp.com/" style="color:#ffffff;text-decoration:underline" target="_blank">Bandcamp</a></div>
<div style="margin-top:12px;font-size:12px;font-style:italic">Independent music. Without boundaries.</div>
</td></tr><tr><td style="padding:12px 0 0;color:#515151;font:11px/1.5 Arial,sans-serif">This email and any attachments are intended for the named recipient and may contain confidential information. If you received it in error, please reply to let us know and delete the message and any attachments. Please do not copy, forward or share its contents.</td></tr></tbody></table></td></tr></tbody></table>` };
}
