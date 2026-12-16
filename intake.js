/* Estimate requests and subcontractor applications.
   Forms with class "js-intake" post to the Apps Script endpoint in config.js
   (field "intakeEndpoint", falling back to "endpoint"). The page first asks the
   endpoint ?kind=status. Only a deployed script that handles these forms answers
   with estimates/subcontractors: true. Until then the form does not pretend to
   send anything: it tells the visitor to email info@distinctcontract.com and
   offers a prefilled email with their answers. */
(function () {
  "use strict";
  var forms = Array.prototype.slice.call(document.querySelectorAll("form.js-intake"));
  if (!forms.length) return;
  var cfg = window.DC_CONFIG || {};
  var endpoint = String(cfg.intakeEndpoint || cfg.endpoint || "").trim();
  var MAX_BYTES = 8 * 1024 * 1024;
  var ready = null;

  function checkReady() {
    if (ready) return ready;
    if (!endpoint) { ready = Promise.resolve({}); return ready; }
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 12000);
    ready = fetch(endpoint + (endpoint.indexOf("?") >= 0 ? "&" : "?") + "kind=status&t=" + Date.now(), { signal: controller.signal })
      .then(function (r) { return r.text(); })
      .then(function (t) { try { return JSON.parse(t.replace(/^\)\]\}',?\s*/, "")); } catch (e) { return {}; } })
      .catch(function () { return {}; })
      .then(function (d) { clearTimeout(timer); return d || {}; });
    return ready;
  }

  function setStatus(el, kind, text) {
    el.className = "form-status" + (kind ? " is-" + kind : "");
    el.textContent = text;
  }

  function readFile(file, label) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var s = String(reader.result || "");
        resolve({ name: file.name, type: file.type || "application/octet-stream", label: label, data: s.slice(s.indexOf(",") + 1) });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  forms.forEach(function (form) {
    var kind = form.getAttribute("data-kind");
    var status = form.querySelector(".form-status");
    var button = form.querySelector("button[type=submit]");
    var note = form.querySelector(".intake-note");
    var isSub = kind === "subcontractor";
    var backendOn = false;

    checkReady().then(function (d) {
      backendOn = isSub ? d.subcontractors === true : d.estimates === true;
      form.setAttribute("data-backend", backendOn ? "on" : "off");
      if (!backendOn && note) {
        note.innerHTML = 'Online ' + (isSub ? 'applications' : 'estimate requests') + ' are not open yet. Email <a href="mailto:info@distinctcontract.com?subject=' +
          encodeURIComponent(isSub ? "Subcontractor application" : "Walters quote request") + '">info@distinctcontract.com</a>' +
          (isSub ? ' with your documents attached.' : ' with your project details, and attach any photos.') + ' <a href="/privacy.html">Privacy policy</a>.';
        if (button) button.querySelector(".btn-text").textContent = "Prepare an email";
      }
    });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var data = {};
      var groups = {};
      var missing = [];
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.type === "file" || el.type === "submit") return;
        if (el.type === "checkbox") {
          if (el.name === "attest") { data.attest = el.checked ? "yes" : ""; return; }
          if (el.checked) groups[el.name] = (groups[el.name] || []).concat(el.value);
          return;
        }
        data[el.name] = el.value.trim();
      });
      Object.keys(groups).forEach(function (k) { data[k] = groups[k].join(", "); });
      if (!data.name && !isSub) missing.push("your name");
      if (isSub && !data.business) missing.push("your business name");
      if (isSub && !data.contact) missing.push("a contact name");
      if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) missing.push("a valid email");
      if (isSub && !data.trades) missing.push("at least one trade");
      if (!isSub && !data.address) missing.push("the project address");
      if (!isSub && !data.types) missing.push("at least one project type");
      if (!isSub && !data.description) missing.push("a project description");
      if (isSub && !data.worktype) missing.push("the type of work");
      if (isSub && !data.gl_policy) missing.push("your general liability insurer and policy number");
      if (isSub && !data.gl_expires) missing.push("your general liability expiration date");
      if (isSub && !data.wc_status) missing.push("your workers’ compensation status");
      if (isSub && data.attest !== "yes") missing.push("the confirmation that your documents are current");

      var files = [];
      var fileProblem = "";
      Array.prototype.forEach.call(form.querySelectorAll("input[type=file]"), function (input) {
        var list = Array.prototype.slice.call(input.files || []);
        if (input.required && !list.length) missing.push("your general liability certificate of insurance");
        list.forEach(function (f) {
          if (f.size > MAX_BYTES) fileProblem = f.name + " is larger than 8 MB.";
          files.push({ file: f, label: input.getAttribute("data-label") || "File" });
        });
      });
      if (!isSub && files.length > 6) fileProblem = "Please choose no more than 6 photos.";
      if (files.length > 12) fileProblem = "Please choose no more than 12 files.";
      if (missing.length || fileProblem) {
        setStatus(status, "error", fileProblem || ("Please add " + missing.join(", ") + "."));
        return;
      }
      data.kind = kind;
      data.page = location.href.slice(0, 180);

      if (!backendOn) {
        var subject = isSub ? "Subcontractor application" : "Walters quote request";
        var labels = { business: "Business", contact: "Contact", name: "Name", email: "Email", phone: "Phone", address: isSub ? "Business address" : "Project address",
          trades: "Trades", types: "Project type", worktype: "Type of work", builder_license: "Builder / M&A license", trade_license: "Trade license",
          gl_policy: "General liability", gl_expires: "GL expiration", wc_status: "Workers' compensation", description: "Description", dates: "Preferred dates", note: "Note" };
        var lines = [];
        Object.keys(labels).forEach(function (k) { if (data[k]) lines.push(labels[k] + ": " + data[k]); });
        if (files.length) lines.push("", "Files to attach: " + files.map(function (f) { return f.file.name; }).join(", "));
        var href = "mailto:info@distinctcontract.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent("Hello Distinct Contracting,\r\n\r\n" + lines.join("\r\n") + "\r\n");
        status.className = "form-status is-pending";
        status.textContent = "Online sending is not open yet. Your email app will open with your answers" + (files.length ? "; please attach your files before sending" : "") + ". If it does not open, ";
        var a = document.createElement("a");
        a.href = href;
        a.textContent = "email info@distinctcontract.com";
        status.appendChild(a);
        status.appendChild(document.createTextNode("."));
        window.location.href = href;
        return;
      }

      if (button) button.disabled = true;
      setStatus(status, "pending", "Sending…");
      Promise.all(files.map(function (f) { return readFile(f.file, f.label); }))
        .then(function (encoded) {
          data.files = JSON.stringify(encoded);
          var controller = new AbortController();
          var timer = setTimeout(function () { controller.abort(); }, 90000);
          return fetch(endpoint, { method: "POST", body: JSON.stringify(data), headers: { "Content-Type": "text/plain;charset=utf-8" }, signal: controller.signal })
            .then(function (r) { return r.text(); })
            .then(function (t) { clearTimeout(timer); return JSON.parse(t.replace(/^\)\]\}',?\s*/, "")); });
        })
        .then(function (res) {
          if (!res || res.ok !== true) throw new Error((res && res.error) || "rejected");
          form.hidden = true;
          var thanks = form.parentElement && form.parentElement.querySelector(".form-thanks");
          if (thanks) { thanks.hidden = false; thanks.setAttribute("tabindex", "-1"); thanks.focus(); }
        })
        .catch(function () {
          setStatus(status, "error", "We couldn’t send that. Check your connection and try again, or email info@distinctcontract.com.");
        })
        .then(function () { if (button) button.disabled = false; });
    });
  });
})();
