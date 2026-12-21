/* Forms post to the Apps Script endpoint in config.js (window.DC_CONFIG.endpoint).
   Success is shown only when the endpoint answers {"ok":true}. On any network or
   server failure the visitor is told it was not sent and given info@distinctcontract.com.
   Nothing is stored in the browser. */
(function () {
  "use strict";
  var forms = Array.prototype.slice.call(document.querySelectorAll("form.js-local-form"));

  function labelFor(el) {
    var l = el.id ? document.querySelector('label[for="' + el.id + '"]') : null;
    if (!l) l = el.closest("label");
    var t = l ? l.textContent : (el.name || "This field");
    return t.replace(/\s+/g, " ").replace(/\s*\(optional\)/i, "").trim();
  }
  function groupName(el) {
    var fs = el.closest("fieldset");
    var lg = fs && fs.querySelector("legend");
    return lg ? lg.textContent.trim() : labelFor(el);
  }
  function errorBox(el) {
    var host = el.closest("fieldset") || el.closest(".field") || el.parentNode;
    var id = (el.id || el.name) + "-local-error";
    var box = document.getElementById(id);
    if (!box) {
      box = document.createElement("p");
      box.className = "form-status is-error local-error";
      box.id = id;
      host.appendChild(box);
    }
    return box;
  }
  function setError(el, msg) {
    var box = errorBox(el);
    box.textContent = msg || "";
    box.hidden = !msg;
    var targets = el.type === "radio" ? el.form.querySelectorAll('[name="' + el.name + '"]') : [el];
    Array.prototype.forEach.call(targets, function (t) {
      if (msg) { t.setAttribute("aria-invalid", "true"); t.setAttribute("aria-describedby", ((t.getAttribute("aria-describedby") || "").replace(box.id, "").trim() + " " + box.id).trim()); }
      else { t.removeAttribute("aria-invalid"); }
    });
  }

  function setupConditional(form) {
    var groups = Array.prototype.slice.call(form.querySelectorAll("[data-when]"));
    if (!groups.length) return;
    function apply() {
      var sel = form.querySelector('[name="interest"]:checked');
      var v = sel ? sel.value.toLowerCase() : "";
      groups.forEach(function (g) {
        var on = g.getAttribute("data-when").split(/\s+/).indexOf(v) >= 0;
        g.hidden = !on;
        Array.prototype.forEach.call(g.querySelectorAll("input, select, textarea"), function (el) { el.disabled = !on; });
      });
    }
    form.addEventListener("change", function (e) { if (e.target.name === "interest") apply(); });
    apply();
    leaseRequired(form);
  }

  // Leasing waiting list: telephone number and address are required only when Lease is selected.
  function leaseRequired(form) {
    if (form.id !== "interest-form") return;
    function upd() {
      var sel = form.querySelector('[name="interest"]:checked');
      var lease = !!sel && sel.value === "Lease";
      [["i-phone", "Telephone number", "Phone (optional)"], ["i-address", "Address", "Address (optional)"]].forEach(function (row) {
        var el = document.getElementById(row[0]);
        var lab = document.getElementById(row[0] + "-label");
        if (!el) return;
        el.required = lease;
        if (lease) el.setAttribute("aria-required", "true"); else el.removeAttribute("aria-required");
        if (lab) lab.textContent = lease ? row[1] : row[2];
        if (!lease) setError(el, "");
      });
    }
    form.addEventListener("change", function (e) { if (e.target.name === "interest") upd(); });
    form.addEventListener("reset", function () { setTimeout(upd, 0); });
    upd();
  }

  function validate(form) {
    var problems = [];
    var seenRadio = {};
    Array.prototype.forEach.call(form.querySelectorAll("input, select, textarea"), function (el) {
      if (el.disabled || el.type === "hidden" || el.name === "_hp") return;
      setError(el, "");
      if (el.type === "radio") {
        if (seenRadio[el.name]) return;
        seenRadio[el.name] = true;
        var radios = form.querySelectorAll('[name="' + el.name + '"]');
        var anyReq = Array.prototype.some.call(radios, function (r) { return r.required; });
        if (anyReq && !form.querySelector('[name="' + el.name + '"]:checked')) problems.push({ el: el, msg: "Please choose one: " + groupName(el) });
        return;
      }
      if (el.type === "checkbox") {
        if (el.required && !el.checked) problems.push({ el: el, msg: "Please check the box: " + labelFor(el) });
        return;
      }
      var val = String(el.value || "").trim();
      if (el.required && !val) {
        problems.push({ el: el, msg: (el.tagName === "SELECT" ? "Please choose: " : "Please enter: ") + labelFor(el) });
        return;
      }
      if (el.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) problems.push({ el: el, msg: "Please enter a valid email address." });
    });
    return problems;
  }

  function collect(form) {
    var data = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.disabled || el.name === "_hp" || el.type === "submit") return;
      if (el.type === "file") { data[el.name] = Array.prototype.map.call(el.files, function (f) { return { name: f.name, size: f.size, type: f.type }; }); return; }
      if (el.type === "checkbox") {
        if (form.querySelectorAll('[name="' + el.name + '"]').length > 1) { if (!Array.isArray(data[el.name])) data[el.name] = []; if (el.checked) data[el.name].push(el.value); }
        else data[el.name] = el.checked;
        return;
      }
      if (el.type === "radio") { if (el.checked) data[el.name] = el.value; else if (!(el.name in data)) data[el.name] = ""; return; }
      data[el.name] = el.value;
    });
    return data;
  }

  var cfg = window.DC_CONFIG || {};
  var endpoint = String(cfg.endpoint || "").trim();
  var EMAIL = "info@distinctcontract.com";
  var MAX_BYTES = 8 * 1024 * 1024;

  function readFile(file, label) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var t = String(reader.result || "");
        resolve({ name: file.name, type: file.type || "application/octet-stream", label: label, data: t.slice(t.indexOf(",") + 1) });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Payload in the shape Code.gs reads: flat fields, checkbox groups joined with ", ",
  // investor basis lists as arrays, uploads as a JSON string of base64 files.
  function buildPayload(form) {
    var kind = form.getAttribute("data-kind") || form.id;
    var data = { kind: kind };
    var groups = {};
    var hp = form.querySelector('[name="_hp"]');
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.disabled || el.name === "_hp" || el.type === "submit" || el.type === "file") return;
      if (el.type === "checkbox") {
        if (el.name === "attest" || el.name === "statements_ack") { data[el.name] = el.checked ? "yes" : ""; return; }
        if (el.checked) groups[el.name] = (groups[el.name] || []).concat(el.value);
        return;
      }
      if (el.type === "radio") { if (el.checked) data[el.name] = el.value; else if (!(el.name in data)) data[el.name] = ""; return; }
      data[el.name] = String(el.value || "").trim();
    });
    Object.keys(groups).forEach(function (k) {
      data[k] = (k === "basis_individual" || k === "basis_entity") ? groups[k] : groups[k].join(", ");
    });
    if (kind === "investor") {
      if (data.investor_type !== "Entity") delete data.basis_entity;
      if (data.investor_type !== "Individual") delete data.basis_individual;
    }
    data._hp = hp ? hp.value : "";
    data.page = location.href.slice(0, 180);
    var reads = [];
    var problem = "";
    Array.prototype.forEach.call(form.querySelectorAll('input[type="file"]'), function (input) {
      Array.prototype.forEach.call(input.files || [], function (f) {
        if (f.size > MAX_BYTES) problem = f.name + " is larger than 8 MB.";
        reads.push(readFile(f, input.getAttribute("data-label") || "File"));
      });
    });
    if (reads.length > 12) problem = "Please choose no more than 12 files.";
    if (problem) return Promise.reject(new Error(problem));
    return Promise.all(reads).then(function (files) {
      if (files.length) data.files = JSON.stringify(files);
      return data;
    });
  }

  function post(data) {
    if (!endpoint) return Promise.reject(new Error("no endpoint"));
    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, data.files ? 90000 : 30000);
    return fetch(endpoint, { method: "POST", body: JSON.stringify(data), headers: { "Content-Type": "text/plain;charset=utf-8" }, signal: controller ? controller.signal : undefined })
      .then(function (r) { return r.text(); })
      .then(function (t) { clearTimeout(timer); return JSON.parse(t.replace(/^\)\]\}',?\s*/, "")); })
      .then(function (res) { if (!res || res.ok !== true) throw new Error((res && res.error) || "rejected"); return res; });
  }

  function failMessage(status, err) {
    if (!status) return;
    status.classList.add("is-error");
    status.classList.remove("is-pending");
    var specific = err && /larger than 8 MB|no more than/.test(err.message) ? err.message + " " : "";
    status.textContent = specific + "Sorry, your form was not sent. Please try again, or email ";
    var a = document.createElement("a");
    a.href = "mailto:" + EMAIL;
    a.textContent = EMAIL;
    status.appendChild(a);
    status.appendChild(document.createTextNode("."));
  }

  forms.forEach(function (form) {
    form.noValidate = true;
    setupConditional(form);
    var status = form.querySelector(".form-status[role='status']");
    var wrap = form.parentNode;
    var thanks = wrap.querySelector(".form-thanks");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var hp = form.querySelector('[name="_hp"]');
      if (hp && hp.value) return;
      var problems = validate(form);
      if (problems.length) {
        problems.forEach(function (p) { setError(p.el, p.msg); });
        if (status) { status.textContent = problems.length === 1 ? "Please fix 1 field before sending." : "Please fix " + problems.length + " fields before sending."; status.classList.add("is-error"); }
        problems[0].el.focus();
        return;
      }
      if (status) { status.textContent = ""; status.classList.remove("is-error"); }
      function showNotQualified() {
        var nq = document.getElementById("investor-not-qualified");
        if (thanks) thanks.hidden = true;
        if (nq) {
          form.hidden = true;
          nq.hidden = false;
          nq.setAttribute("tabindex", "-1");
          nq.focus();
        }
      }
      if (form.id === "investor-form") {
        var noneChecked = form.getAttribute("data-last-result") === "not-qualified" || !!form.querySelector("[data-basis]:not([hidden]) input[data-none]:checked");
        if (noneChecked) { showNotQualified(); return; }
      }
      var button = form.querySelector('button[type="submit"]');
      if (button) button.disabled = true;
      if (status) { status.classList.remove("is-error"); status.classList.add("is-pending"); status.textContent = "Sending\u2026"; }
      buildPayload(form)
        .then(post)
        .then(function (res) {
          if ((form.getAttribute("data-kind") || "") === "rent-lease-buy") refreshCounts(res);
        })
        .then(function () {
          if (status) { status.textContent = ""; status.classList.remove("is-pending"); }
          if (form.id !== "investor-form") { form.reset(); setupConditional(form); }
          if (thanks) {
            form.hidden = true;
            thanks.hidden = false;
            thanks.setAttribute("tabindex", "-1");
            thanks.focus();
          } else if (status) {
            status.textContent = "Thank you. Your form was sent to Distinct Contracting.";
          }
        })
        .catch(function (err) {
          if (status) status.classList.remove("is-pending");
          if (form.id === "investor-form" && err && err.message === "not_accredited") {
            if (status) { status.textContent = ""; status.classList.remove("is-error"); }
            showNotQualified();
            return;
          }
          failMessage(status, err);
        })
        .then(function () { if (button) button.disabled = false; });
    });
  });

  // Live waitlist counts: repaint every [data-count-for] after a successful waiting-list
  // submission, using the counts Code.gs returns, or GET ?action=counts if none came back.
  function countLabel(n) {
    n = Number(n) || 0;
    return n === 1 ? "1 person on the waitlist" : n + " people on the waitlist";
  }
  function paintCounts(counts) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-count-for]"), function (el) {
      var id = el.getAttribute("data-count-for");
      var n = counts && Object.prototype.hasOwnProperty.call(counts, id) ? counts[id] : 0;
      el.textContent = countLabel(n);
    });
  }
  function refreshCounts(res) {
    if (!document.querySelector("[data-count-for]")) return;
    if (res && res.counts && typeof res.counts === "object") { paintCounts(res.counts); return; }
    if (!endpoint) return;
    var sep = endpoint.indexOf("?") >= 0 ? "&" : "?";
    fetch(endpoint + sep + "action=counts&t=" + Date.now(), { method: "GET", headers: { "Accept": "application/json" } })
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var data = JSON.parse(String(t).replace(/^\)\]\}',?\s*/, ""));
        if (data && data.ok === true && data.counts && typeof data.counts === "object") paintCounts(data.counts);
      })
      .catch(function () { /* keep the count already shown */ });
  }

  // Waiting list: /projects.html?project=<id>#waitlist preselects that project.
  (function () {
    var form = document.getElementById("interest-form");
    if (!form) return;
    var want = new URLSearchParams(location.search).get("project");
    if (!want) return;
    var map = { "townhouse-horseshoe": "i-project-town", "townhouse-development": "i-project-town", "storage-office-bathroom": "i-project-office", "storage-no-facilities": "i-project-plain" };
    var el = map[want] && document.getElementById(map[want]);
    if (el) el.checked = true;
  })();
})();
