/**
 * BuzzMint enquiry form -> Google Sheet
 * Is script ko Google Sheet ke "Extensions > Apps Script" mein paste karo, phir Web app ke roop mein Deploy karo.
 * Sheets "Client Enquiries" aur "Influencer Enquiries" pehli enquiry pe khud ban jaati hain.
 */

var SHEETS = {
  client: {
    name: 'Client Enquiries',
    headers: ['Date & Time (IST)', 'Name', 'Company', 'Email', 'Phone', 'City', 'Service', 'Budget', 'Message'],
    fields: ['name', 'company', 'email', 'phone', 'city', 'service', 'budget', 'message']
  },
  influencer: {
    name: 'Influencer Enquiries',
    headers: ['Date & Time (IST)', 'Name', 'Email', 'Phone', 'City', 'Platform', 'Handle', 'Profile Link', 'Followers', 'Niche', 'Collaboration', 'About'],
    fields: ['name', 'email', 'phone', 'city', 'platform', 'handle', 'link', 'size', 'niche', 'collab', 'message']
  }
};

var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function clean_(v, max) {
  if (typeof v !== 'string') return '';
  return v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().substring(0, max || 200);
}

// Formula injection se bachav: "=" ya formula jaisi value (+SUM(..), @cmd(..)) ke aage ' laga do.
function safeCell_(s) {
  return /^(=|[+\-@]\s*[A-Za-z_]+\()/.test(s) ? "'" + s : s;
}

function validate_(type, d) {
  var e = {};
  var phoneDigits = String(d.phone || '').replace(/\D/g, '');
  if (!d.name) e.name = 'Naam likhna zaroori hai.';
  if (!EMAIL_RE.test(d.email || '')) e.email = 'Sahi email address likhein.';
  if (phoneDigits.length < 10 || phoneDigits.length > 12) e.phone = 'Sahi 10 digit phone number likhein.';
  if (type === 'client') {
    if (!d.company) e.company = 'Company / brand ka naam likhein.';
    if (!d.service) e.service = 'Ek service chunein.';
    if (!d.budget) e.budget = 'Budget range chunein.';
  } else {
    if (!d.city) e.city = 'Apna city likhein.';
    if (!d.handle) e.handle = 'Apna Instagram / channel handle likhein.';
    if (!d.platform) e.platform = 'Main platform chunein.';
    if (!d.size) e.size = 'Followers range chunein.';
    if (!d.niche) e.niche = 'Apna niche chunein.';
    if (!d.collab) e.collab = 'Collaboration type chunein.';
  }
  return e;
}

function getSheet_(ss, def) {
  var sheet = ss.getSheetByName(def.name);
  if (!sheet) {
    sheet = ss.insertSheet(def.name);
    sheet.appendRow(def.headers);
    sheet.getRange(1, 1, 1, def.headers.length).setFontWeight('bold').setBackground('#7C3AED').setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json_({ ok: false, message: 'Request khali hai.' });
    }

    var body;
    try {
      body = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return json_({ ok: false, message: 'Request ka format galat hai.' });
    }

    var def = SHEETS[body.type];
    if (!def) return json_({ ok: false, message: 'Form type galat hai.' });

    // Honeypot: bots "website" field bhar dete hain. Chup-chaap success dikha do, save mat karo.
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      return json_({ ok: true, message: 'Enquiry mil gayi.' });
    }

    var data = {};
    def.fields.forEach(function (f) { data[f] = clean_(body[f], f === 'message' ? 1000 : 200); });
    if (data.email) data.email = data.email.toLowerCase();

    var errors = validate_(body.type, data);
    if (Object.keys(errors).length) {
      return json_({ ok: false, message: 'Kuch fields sahi nahi hain. Dobara check karein.', errors: errors });
    }

    var now = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd/MM/yyyy hh:mm:ss a');
    var row = [now].concat(def.fields.map(function (f) { return safeCell_(data[f]); }));

    lock.waitLock(20000); // ek time pe ek hi write
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = getSheet_(ss, def);
    sheet.appendRow(row);
    SpreadsheetApp.flush();

    return json_({ ok: true, message: 'Enquiry mil gayi. Hum jaldi contact karenge.' });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, message: 'Enquiry save nahi ho paayi. Please dobara try karein.' });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

// Browser mein URL kholne par test ke liye.
function doGet() {
  return json_({ ok: true, message: 'BuzzMint enquiry endpoint chal raha hai.' });
}
