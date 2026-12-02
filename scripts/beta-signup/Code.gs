const SPREADSHEET_PROPERTY = 'BETA_SPREADSHEET_ID';
const SHEET_NAME = 'Applications';
const AUDIO_PAGE = 'https://larrylush.github.io/Blackunicornmusic/BlackUnicornAudio.html#form02-2p';
const PLUGINS = ['PixelMorph', 'MIDI Ascension', 'Beat Styler', 'BOBULATOR', 'Future betas'];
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
  if (fields.website || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !osVersion || !daw || !PLATFORMS.includes(fields.platform) ||
      !FORMATS.includes(fields.format) || fields.consent !== 'yes') {
    return receipt('Check your application', 'Use your browser’s Back button to review the required fields and try again.');
  }

  try {
    const details = [name, email, fields.platform, osVersion, daw, fields.format,
      interests.join(', '), notes, 'Yes'];
    applicationsSheet().appendRow([new Date(), ...details.map(asText)]);
    return receipt('Application received', 'Thanks for applying. We’ll email you if there’s a beta that fits your setup.');
  } catch (error) {
    console.error('Unable to write beta application');
    return receipt('Application could not be saved', 'Use your browser’s Back button to try again.');
  }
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
