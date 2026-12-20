/**
 * Distinct Contracting — private waitlist.
 *
 * Container-bound to the Google Sheet (Extensions → Apps Script).
 * Deploy as a web app: execute as me, access "Anyone".
 *
 * doGet returns counts only. doPost appends one row and returns counts only.
 * Neither response includes names, emails, or other submitted fields.
 * The spreadsheet stays private. See SETUP.md.
 */
var NOTIFY_TO = "info@distinctcontract.com";

var RENTER_HEADERS = ["Timestamp", "Projects", "Name", "Email", "Phone", "Move-in", "Budget", "Household", "Bedrooms", "Furnished", "Employer", "Heard", "Note", "Page", "Interest", "Address", "Timeline", "Use"];
var EMPLOYER_HEADERS = ["Timestamp", "Projects", "Company", "Contact name", "Email", "Units or people", "Note", "Page"];

function doGet(e) {
  try {
    var extra = handleExtra_(params_(e));
    if (extra) return json_(extra);
    return json_({ ok: true, counts: countRenters_() });
  } catch (err) {
    return json_({ ok: false, error: "server" });
  }
}

function doPost(e) {
  try {
    return json_(handlePost_(e));
  } catch (err) {
    return json_({ ok: false, error: "server" });
  }
}

function handlePost_(e) {
  var data = params_(e);
  var extra = handleExtra_(data);
  if (extra) return extra;
  if (String(data._hp || "").trim()) {
    return { ok: true, counts: countRenters_() };
  }
  var kind = String(data.kind || "").trim().toLowerCase();
  var kindIn = String(data.kind || "").trim().toLowerCase();
  var projects = projects_(data.projects);
  // The rent/lease/buy waiting list lets people leave the project choice blank.
  if (!projects && !(kindIn === "rent-lease-buy" && !String(data.projects || "").trim())) return { ok: false, error: "projects" };

  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    if (kind === "renter" || kind === "rent-lease-buy") {
      var row = renterRow_(data, projects, kind === "rent-lease-buy");
      if (!row) return { ok: false, error: "fields" };
      sheet_("Renters", RENTER_HEADERS).appendRow(row);
      notify_(
        "Waitlist signup: " + projects + " — " + clip_(data.name, 80),
        rowText_(RENTER_HEADERS, row),
        row[3]
      );
    } else if (kind === "employer") {
      var erow = employerRow_(data, projects);
      if (!erow) return { ok: false, error: "fields" };
      sheet_("Employers", EMPLOYER_HEADERS).appendRow(erow);
      notify_(
        "Employer housing inquiry: " + clip_(data.company, 80),
        rowText_(EMPLOYER_HEADERS, erow),
        erow[4]
      );
    } else {
      return { ok: false, error: "kind" };
    }
    return { ok: true, counts: countRenters_() };
  } finally {
    lock.releaseLock();
  }
}

function renterRow_(data, projects, isInterest) {
  var name = clip_(data.name, 120);
  var email = email_(data.email);
  var movein = clip_(data.movein, 80);
  var budget = clip_(data.budget, 80);
  var household = clip_(data.household, 40);
  var bedrooms = clip_(data.bedrooms, 40);
  var furnished = clip_(data.furnished, 40);
  var heard = clip_(data.heard, 80);
  var interest = clip_(data.interest, 20);
  var phone = clip_(data.phone, 40);
  var address = clip_(data.address, 240);
  if (isInterest) {
    // Rent / Lease / Buy form: interest, name and email required; the rest depend on the choice.
    if (["Rent", "Lease", "Buy"].indexOf(interest) === -1) return null;
    if (!name || !email) return null;
    if (interest === "Lease" && (!phone || !address)) return null;
  } else if (!name || !email || !movein || !budget || !household || !bedrooms || !furnished || !heard) return null;
  return [
    new Date(),
    projects,
    cell_(name),
    email,
    cell_(phone),
    cell_(movein),
    cell_(budget),
    cell_(household),
    cell_(bedrooms),
    cell_(furnished),
    cell_(clip_(data.employer, 160)),
    cell_(heard),
    cell_(clip_(data.note, 2000)),
    cell_(clip_(data.page, 180)),
    cell_(interest),
    cell_(address),
    cell_(clip_(data.timeline, 80)),
    cell_(clip_(data.use, 80))
  ];
}

/** Map the waiting-list checkbox labels to the project ids used for public counts. */
var PROJECT_LABELS = {
  "townhouse horseshoe": "townhouse-horseshoe",
  "townhouse development": "townhouse-horseshoe",
  "storage units with an office and bathroom": "storage-office-bathroom",
  "storage units without facilities": "storage-no-facilities"
};

function employerRow_(data, projects) {
  var company = clip_(data.company, 160);
  var contact = clip_(data.contact, 120);
  var email = email_(data.email);
  var headcount = clip_(data.headcount, 80);
  if (!company || !contact || !email || !headcount) return null;
  return [
    new Date(),
    projects,
    cell_(company),
    cell_(contact),
    email,
    cell_(headcount),
    cell_(clip_(data.note, 2000)),
    cell_(clip_(data.page, 180))
  ];
}

/** Unique email addresses per project id. Employer rows are not included. */
function countRenters_() {
  var sh = sheet_("Renters", RENTER_HEADERS);
  var last = sh.getLastRow();
  var counts = {};
  if (last < 2) return counts;
  var values = sh.getRange("B2:D" + last).getValues();
  var seen = {};
  values.forEach(function (row) {
    var ids = String(row[0] || "").toLowerCase().split(",");
    var email = String(row[2] || "").trim().toLowerCase();
    if (!email) return;
    ids.forEach(function (id) {
      id = id.trim();
      if (!id) return;
      if (!seen[id]) seen[id] = {};
      seen[id][email] = true;
    });
  });
  Object.keys(seen).forEach(function (id) {
    counts[id] = Object.keys(seen[id]).length;
  });
  return counts;
}

function sheet_(name, headers) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.appendRow(headers);
  else if (name === "Renters" && sh.getLastColumn() < headers.length) {
    // Existing Renters tab: add the new Interest / Address / Timeline / Use headings to the right.
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
  return sh;
}

function params_(e) {
  var out = {};
  var src = (e && e.parameter) || {};
  Object.keys(src).forEach(function (key) { out[key] = src[key]; });
  if (e && e.postData && e.postData.contents && (String(e.postData.type || "").indexOf("application/json") !== -1 || String(e.postData.type || "").indexOf("text/plain") !== -1)) {
    try {
      var parsed = JSON.parse(e.postData.contents);
      Object.keys(parsed).forEach(function (key) { out[key] = parsed[key]; });
    } catch (err) { /* ignore malformed JSON */ }
  }
  return out;
}

function projects_(value) {
  var parts = String(value || "").split(",");
  var seen = {};
  var out = [];
  for (var i = 0; i < parts.length; i++) {
    var id = parts[i].trim().toLowerCase();
    if (!id) continue;
    if (PROJECT_LABELS[id]) id = PROJECT_LABELS[id];
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || id.length > 40) return "";
    if (!seen[id]) {
      seen[id] = true;
      out.push(id);
    }
  }
  if (!out.length || out.length > 8) return "";
  return out.join(", ");
}

function email_(value) {
  var s = String(value || "").trim().toLowerCase();
  if (s.length > 200) return "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return "";
  return s;
}

function clip_(value, max) {
  var s = String(value == null ? "" : value).replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
  if (s.length > max) s = s.slice(0, max);
  return s;
}

/** Keep a cell from being read as a formula if it starts with = + - or @. */
function cell_(value) {
  var s = String(value || "");
  if (/^[=+\-@]/.test(s)) return "'" + s;
  return s;
}

function rowText_(headers, row) {
  var lines = [];
  for (var i = 0; i < headers.length; i++) {
    var shown = row[i] instanceof Date ? Utilities.formatDate(row[i], Session.getScriptTimeZone() || "America/Detroit", "yyyy-MM-dd HH:mm") : String(row[i] || "");
    lines.push(headers[i] + ": " + shown);
  }
  lines.push("");
  lines.push("Full list: open the private Google Sheet. The website shows only the count.");
  return lines.join("\n");
}

function notify_(subject, body, replyTo, attachments) {
  try {
    var msg = {
      to: NOTIFY_TO,
      replyTo: email_(replyTo) || NOTIFY_TO,
      subject: clip_(subject, 180),
      body: body
    };
    if (attachments && attachments.length) msg.attachments = attachments;
    MailApp.sendEmail(msg);
  } catch (err) {
    /* The row is already saved. A mail failure should not reject the signup. */
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* =====================================================================
   Added: subcontractor applications, estimate requests, and status.
   Deploy as a NEW VERSION of the existing web app (Manage deployments ->
   edit -> New version) so the /exec URL in config.js does not change.

   Optional Script Properties (Project Settings -> Script properties):
     SUB_FOLDER_ID  Drive folder that receives uploaded documents.
                    If unset, the script creates/uses a folder named
                    "Distinct Contracting - Subcontractor documents".
   Uploaded files stay private in that Drive folder.
   ===================================================================== */

var ESTIMATE_HEADERS = ["Timestamp", "Name", "Email", "Phone", "Project address", "Project types", "Description", "Preferred dates", "Photos", "Page"];
var SUB_HEADERS = ["Timestamp", "Business name", "Contact name", "Email", "Phone", "Business address", "Trades", "Work type", "Residential builder / M&A license no.", "Trade license no.", "General liability insurer and policy", "GL expiration", "Workers' comp status", "Folder", "Files", "Note", "Page"];
var MAX_FILE_BYTES = 8 * 1024 * 1024;
var MAX_FILES = 12;
var ALLOWED_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/heic", "image/heif", "image/webp"];

function handleExtra_(data) {
  var kind = String(data.kind || "").trim().toLowerCase();
  if (kind === "status") {
    return { ok: true, estimates: true, subcontractors: true, investor: true, waitlist: true };
  }
  if (String(data._hp || "").trim()) return { ok: true };
  if (kind === "estimate") return saveEstimate_(data);
  if (kind === "subcontractor") return saveSubcontractor_(data);
  if (kind === "investor") return saveInvestor_(data);
  return null;
}

function files_(data) {
  var raw = data.files;
  if (!raw) return [];
  var list = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (!Array.isArray(list)) return [];
  if (list.length > MAX_FILES) throw new Error("too many files");
  return list.map(function (f) {
    var type = String(f.type || "").toLowerCase();
    if (ALLOWED_TYPES.indexOf(type) === -1) throw new Error("file type");
    var bytes = Utilities.base64Decode(String(f.data || ""));
    if (bytes.length > MAX_FILE_BYTES) throw new Error("file too large");
    var name = clip_(f.name, 120).replace(/[\\\/:*?"<>|]/g, "_") || "upload";
    return { name: name, label: clip_(f.label, 80), blob: Utilities.newBlob(bytes, type, name) };
  });
}

function saveFiles_(files, folderName, parent) {
  if (!files.length) return { folder: null, links: [] };
  var folder = parent.createFolder(folderName);
  var links = [];
  files.forEach(function (f, i) {
    var file = folder.createFile(f.blob);
    if (f.label) file.setName((i + 1) + " - " + f.label + " - " + f.name);
    links.push((f.label ? f.label + ": " : "") + file.getUrl());
  });
  return { folder: folder, links: links };
}

/**
 * Saves uploaded files to a private Drive folder.
 * Drive is only touched when files were actually uploaded, so a submission
 * without files never depends on Drive access.
 * If Drive fails (for example the Drive permission was never approved for this
 * deployment), the submission is still recorded: the files are returned as
 * email attachments so they reach info@ instead of being lost.
 */
function storeFiles_(files, folderName) {
  if (!files.length) return { folder: null, links: [], attachments: [] };
  try {
    var saved = saveFiles_(files, folderName, subFolder_());
    return { folder: saved.folder, links: saved.links, attachments: [] };
  } catch (err) {
    return {
      folder: null,
      links: files.map(function (f) {
        return (f.label ? f.label + ": " : "") + f.name + " (Drive save failed; attached to the notification email)";
      }),
      attachments: files.map(function (f) { return f.blob; })
    };
  }
}

function subFolder_() {
  var id = PropertiesService.getScriptProperties().getProperty("SUB_FOLDER_ID");
  if (id) return DriveApp.getFolderById(id);
  var name = "Distinct Contracting - Subcontractor documents";
  var it = DriveApp.getFoldersByName(name);
  return it.hasNext() ? it.next() : DriveApp.createFolder(name);
}

function stamp_() {
  return Utilities.formatDate(new Date(), "America/Detroit", "yyyy-MM-dd HHmm");
}

function saveEstimate_(data) {
  var name = clip_(data.name, 120);
  var email = email_(data.email);
  var phone = clip_(data.phone, 40);
  var address = clip_(data.address, 240);
  var types = clip_(data.types, 300);
  var description = clip_(data.description, 3000);
  if (!name || !email || !address || !types || !description) return { ok: false, error: "fields" };
  var files;
  try { files = files_(data); } catch (err) { return { ok: false, error: "files" }; }
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var saved = storeFiles_(files, stamp_() + " - " + name + " - estimate photos");
    var row = [new Date(), cell_(name), email, cell_(phone), cell_(address), cell_(types), cell_(description),
      cell_(clip_(data.dates, 200)), saved.links.join("\n"), cell_(clip_(data.page, 180))];
    sheet_("Estimates", ESTIMATE_HEADERS).appendRow(row);
    var body = rowText_(ESTIMATE_HEADERS, row);
    notify_("Estimate request: " + types + " - " + name, body, email, saved.attachments);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

function saveSubcontractor_(data) {
  var business = clip_(data.business, 160);
  var contact = clip_(data.contact, 120);
  var email = email_(data.email);
  var trades = clip_(data.trades, 300);
  if (!business || !contact || !email || !trades) return { ok: false, error: "fields" };
  if (String(data.attest || "") !== "yes") return { ok: false, error: "attest" };
  var files;
  try { files = files_(data); } catch (err) { return { ok: false, error: "files" }; }
  if (!files.length) return { ok: false, error: "nofiles" };
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var saved = storeFiles_(files, stamp_() + " - " + business);
    var row = [new Date(), cell_(business), cell_(contact), email, cell_(clip_(data.phone, 40)), cell_(clip_(data.address, 240)),
      cell_(trades), cell_(clip_(data.worktype, 80)), cell_(clip_(data.builder_license, 60)), cell_(clip_(data.trade_license, 120)),
      cell_(clip_(data.gl_policy, 160)), cell_(clip_(data.gl_expires, 40)), cell_(clip_(data.wc_status, 120)),
      saved.folder ? saved.folder.getUrl() : "", saved.links.join("\n"), cell_(clip_(data.note, 2000)), cell_(clip_(data.page, 180))];
    sheet_("Subcontractors", SUB_HEADERS).appendRow(row);
    notify_("Subcontractor application: " + business + " - " + trades, rowText_(SUB_HEADERS, row), email, saved.attachments);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

/* =====================================================================
   Added: investor inquiries (kind=investor).
   Stored on a separate "Investor Inquiries" tab, never on Renters, and never
   counted in the public waiting-list counts. Notification goes only to
   info@ with an [INVESTOR INQUIRY] subject. No auto-reply to the visitor.
   No payment fields and no document uploads are accepted.
   ===================================================================== */

var INVESTOR_HEADERS = ["Timestamp", "Name", "Email", "Phone", "Investor type", "Accredited investor basis", "Projects of interest", "Amount considered", "Note", "Statements acknowledged", "Page"];

function list_(value) {
  if (value == null) return [];
  var arr = Array.isArray(value) ? value : String(value).split(/\s*\|\s*|\n/);
  return arr.map(function (v) { return clip_(v, 400); }).filter(function (v) { return v; });
}

function saveInvestor_(data) {
  var name = clip_(data.name, 120);
  var email = email_(data.email);
  var type = clip_(data.investor_type, 20);
  if (!name || !email) return { ok: false, error: "fields" };
  if (type !== "Individual" && type !== "Entity") return { ok: false, error: "investor_type" };
  var basis = list_(type === "Entity" ? data.basis_entity : data.basis_individual);
  if (!basis.length) return { ok: false, error: "basis" };
  for (var i = 0; i < basis.length; i++) {
    if (/^none of these apply/i.test(basis[i])) return { ok: false, error: "not_accredited" };
  }
  if (String(data.statements_ack || "") !== "yes" && data.statements_ack !== true) return { ok: false, error: "statements_ack" };
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var row = [new Date(), cell_(name), email, cell_(clip_(data.phone, 40)), type, cell_(basis.join(" | ")),
      cell_(list_(data.projects).join(", ")), cell_(clip_(data.amount, 80)), cell_(clip_(data.note, 2000)), "yes", cell_(clip_(data.page, 180))];
    sheet_("Investor Inquiries", INVESTOR_HEADERS).appendRow(row);
    var body = rowText_(INVESTOR_HEADERS, row).replace("The website shows only the count.", "Investor inquiries are kept separately from the housing waiting list.");
    notify_("[INVESTOR INQUIRY] " + type + " - " + name, body, email);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}
