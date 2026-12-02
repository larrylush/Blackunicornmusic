const SPREADSHEET_PROPERTY = 'BETA_SPREADSHEET_ID';
const SHEET_NAME = 'Applications';
const AUDIO_PAGE = 'https://larrylush.github.io/Blackunicornmusic/BlackUnicornAudio.html#form02-2p';
const PLUGINS = ['PixelMorph', 'MIDI Ascension', 'BOBULATOR', 'Future betas'];
const PLATFORMS = ['macOS (Apple silicon)', 'macOS (Intel)', 'Windows', 'Other'];
const FORMATS = ['AU', 'VST3', 'AU and VST3', 'Standalone', 'Other / unsure'];

function applicationsSheet() {
  const id = PropertiesService.getScriptProperties().getProperty(SPREADSHEET_PROPERTY);
  return SpreadsheetApp.openById(id).getSheetByName(SHEET_NAME);
}

function doGet() {
  return receipt('Beta testing', 'Apply using the form on the Black Unicorn Audio website.');
}

function doPost(event) {
  const fields = event.parameter;
  const name = bounded(fields.name, 100);
  const email = bounded(fields.email, 254).toLowerCase();
  const osVersion = bounded(fields.osVersion, 80);
  const daw = bounded(fields.daw, 120);
  const notes = bounded(fields.notes, 1500);
  const interests = PLUGINS.filter(plugin => (event.parameters.plugins || []).includes(plugin));
  if (fields.website || !name || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ||
      !osVersion || !daw || !PLATFORMS.includes(fields.platform) ||
      !FORMATS.includes(fields.format) || fields.consent !== 'yes') {
    return receipt('Check your application', 'Use your browser’s Back button to review the required fields and try again.');
  }

  try {
    const details = [name, email, fields.platform, osVersion, daw, fields.format,
      interests.join(', '), notes, 'Yes'];
    applicationsSheet().appendRow([new Date(), ...details.map(asText)]);
  } catch (error) {
    console.error('Unable to write beta application');
    return receipt('Application could not be saved', 'Use your browser’s Back button to try again.');
  }
  try {
    if (sendBetaDownloads(email, fields.platform, fields.format, interests)) {
      return receipt('Application received', 'Your beta download links have been emailed to you.');
    }
  } catch (error) {
    console.error('Unable to deliver beta downloads', error.name);
  }

  return receipt('Application received', 'Thanks for applying. We’ll email you if there’s a beta that fits your setup.');
}

function sendBetaDownloads(email, platform, format, interests) {
  // BETA_DOWNLOAD_FILES is a JSON object keyed by plugin name, then "mac" or
  // "windows". Each platform has an array of {id, label, format} objects.
  // Use "all" for packages that cover the platform without format filtering.
  const raw = PropertiesService.getScriptProperties().getProperty('BETA_DOWNLOAD_FILES');
  if (!raw || !interests.length) return false;

  const packages = JSON.parse(raw);
  const os = platform === 'Windows' ? 'windows' : platform.startsWith('macOS') ? 'mac' : null;
  if (!os) return false;

  const formats = format === 'AU and VST3' ? ['AU', 'VST3'] : [format];
  const sections = [];
  const htmlLinks = [];
  for (const plugin of interests) {
    const builds = packages[plugin]?.[os] || [];
    const matching = builds.filter(build => build.format === 'all' || formats.includes(build.format));
    const downloads = matching.length ? matching : builds;
    if (!downloads.length) continue;

    const links = downloads.map(build => {
      const file = DriveApp.getFileById(build.id);
      file.addViewer(email);
      const url = file.getUrl();
      htmlLinks.push('<p style="margin:12px 0"><a style="display:inline-block;background:#111;color:#fff;padding:10px 16px;text-decoration:none;font-weight:bold" href="' +
        escapeBetaHtml(url) + '">' + escapeBetaHtml(build.label) + '</a></p>');
      return build.label + ' — ' + url;
    });
    sections.push(plugin + '\n' + links.join('\n'));
  }

  if (!sections.length) return false;
  MailApp.sendEmail({
    to: email,
    subject: 'Your Black Unicorn Audio beta downloads',
    name: 'Black Unicorn Audio',
    htmlBody: "<table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" style=\"background:#fff;color:#000;font-family:Arial,sans-serif\"><tbody><tr><td align=\"center\" style=\"padding:24px 16px\"><table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" style=\"max-width:560px;text-align:left\"><tbody><tr><td style=\"padding:0 0 18px;border-bottom:1px solid #000\"><div style=\"font-size:10px;line-height:1.5;font-weight:bold;letter-spacing:1.4px;margin-bottom:13px\">INDEPENDENT RECORD LABEL / ELECTRONIC ARTS</div><a href=\"https://larrylush.github.io/Blackunicornmusic/\" target=\"_blank\"><img src=\"https://larrylush.github.io/Blackunicornmusic/assets/images/black-unicorn-email-masthead.png\" alt=\"BLACK UNICORN MUSIC\" style=\"width:560px;max-width:100%\"></a><p style=\"margin:14px 0 0;font-size:15px\">Independent music. Without boundaries.</p></td></tr><tr><td style=\"padding:22px 0;font-size:16px;line-height:1.55\">" +
      '<h1 style="font-size:24px;margin:0 0 12px">Your beta downloads are ready</h1>' +
      '<p>Thanks for signing up to test our plug-ins. Here are the beta builds available for your platform.</p>' +
      htmlLinks.join('') +
      '<p>Open the links using the email address you signed up with. Reply to this email with any feedback.</p>' +
      '<p>Come and hear the music behind the plug-ins. <a href="https://larrylush.github.io/Blackunicornmusic/catalogue.html">Explore the catalogue</a> or read the <a href="https://larrylush.github.io/Blackunicornmusic/studio-stories.html">Studio Stories</a>.</p>' +
      '<p>Enjoy making some noise,<br>Larry</p>' +
      "</td></tr><tr><td bgcolor=\"#111111\" style=\"background-color:#111111;color:#ffffff;padding:18px 20px;font-family:Arial,sans-serif;font-size:14px;line-height:1.55\">\r\n<div style=\"font-size:11px;font-weight:bold;letter-spacing:1.6px;margin-bottom:5px\">BLACK UNICORN RECORDS</div>\r\n<div style=\"font-size:21px;font-weight:bold;line-height:1.2\">Larry Lush</div>\r\n<div style=\"margin:5px 0 11px\"><a href=\"mailto:blackunirecords@gmail.com\" style=\"color:#ffffff;text-decoration:underline\" target=\"_blank\">blackunirecords@gmail.com</a></div>\r\n<div style=\"font-weight:bold\"><a href=\"https://larrylush.github.io/Blackunicornmusic/\" style=\"color:#ffffff;text-decoration:underline\" target=\"_blank\">Website</a>  ·  <a href=\"https://larrylush.github.io/Blackunicornmusic/catalogue.html\" style=\"color:#ffffff;text-decoration:underline\" target=\"_blank\">Catalogue</a>  ·  <a href=\"https://larrylush.bandcamp.com/\" style=\"color:#ffffff;text-decoration:underline\" target=\"_blank\">Bandcamp</a></div>\r\n<div style=\"margin-top:12px;font-size:12px;font-style:italic\">Independent music. Without boundaries.</div>\r\n</td></tr><tr><td style=\"padding:12px 0 0;color:#515151;font:11px/1.5 Arial,sans-serif\">This email and any attachments are intended for the named recipient and may contain confidential information. If you received it in error, please reply to let us know and delete the message and any attachments. Please do not copy, forward or share its contents.</td></tr></tbody></table></td></tr></tbody></table>",
    body: 'Thanks for signing up to test our plug-ins. Download the builds available for your platform below.\n\n' +
      sections.join('\n\n') +
      '\n\nOpen these links using the email address you signed up with. Reply to this email with any feedback.\n\nBlack Unicorn Audio'
  });
  return true;
}

function escapeBetaHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function bounded(value, limit) {
  return String(value || '').trim().slice(0, limit);
}

function asText(value) {
  return /^[=+@-]/.test(value) ? "'" + value : value;
}

function receipt(title, message) {
  return HtmlService.createHtmlOutput(
    '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + title + '</title></head><body style="margin:0;background:#121212;color:#f5f2ed;font:17px/1.55 system-ui">' +
    '<main style="max-width:640px;margin:auto;padding:12vh 24px"><p style="color:#e8bb77">Black Unicorn Audio</p>' +
    '<h1>' + title + '</h1><p>' + message + '</p><a target="_top" style="color:#e8bb77" href="' + AUDIO_PAGE +
    '">Back to Black Unicorn Audio</a></main></body></html>');
}
