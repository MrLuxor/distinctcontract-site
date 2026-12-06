/* Distinct Contracting — shared page behavior. Vanilla JS, no dependencies. Motion lives in CSS only. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Navigation (mobile overlay with focus trap) ---------- */
  var toggle = $(".nav-toggle"), nav = $("#site-nav");
  var mainEl = $("#main"), footerEl = $(".site-footer"), mbar = $("#mbar"), skip = $(".skip-link");
  var lastFocus = null;
  function navFocusable() {
    var list = [toggle];
    $$("a, button", nav).forEach(function (el) { if (!el.disabled) list.push(el); });
    return list;
  }
  function setInert(on) {
    [mainEl, footerEl, mbar, skip].forEach(function (el) {
      if (!el) return;
      if ("inert" in el) el.inert = on;
      else if (on) el.setAttribute("aria-hidden", "true");
      else el.removeAttribute("aria-hidden");
    });
  }
  function setNav(open) {
    var isOpen = document.body.classList.contains("nav-open");
    if (open === isOpen) return;
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) {
      lastFocus = document.activeElement;
      setInert(true);
      var first = $$("a", nav)[0] || toggle;
      requestAnimationFrame(function () { first.focus(); });
    } else {
      setInert(false);
      var back = lastFocus && typeof lastFocus.focus === "function" ? lastFocus : toggle;
      requestAnimationFrame(function () { back.focus(); });
    }
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setNav(!document.body.classList.contains("nav-open")); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    document.addEventListener("keydown", function (e) {
      if (!document.body.classList.contains("nav-open")) return;
      if (e.key === "Escape") { setNav(false); return; }
      if (e.key !== "Tab") return;
      var list = navFocusable(), first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    window.matchMedia("(min-width: 56.0625rem)").addEventListener("change", function (m) { if (m.matches) setNav(false); });
  }

  /* ---------- Mobile action bar: only once the hero is out of view, hidden over the quote form ---------- */
  if (mbar) {
    var watch = $$("[data-mbar-hide]");
    if (!watch.length || !("IntersectionObserver" in window)) {
      document.body.classList.add("mbar-on");
    } else {
      var visible = new Set();
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) visible.add(en.target); else visible.delete(en.target); });
        document.body.classList.toggle("mbar-on", visible.size === 0);
      }, { threshold: 0 });
      watch.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- FAQ accordion ---------- */
  var items = $$(".faq-item");
  items.forEach(function (item) {
    var q = $(".faq-q", item);
    if (!q) return;
    q.addEventListener("click", function () {
      var open = !item.classList.contains("open");
      items.forEach(function (o) {
        var on = o === item ? open : false;
        o.classList.toggle("open", on);
        $(".faq-q", o).setAttribute("aria-expanded", on ? "true" : "false");
      });
    });
  });

  /* ---------- Work page: industry filter (without JS every sample shows and the chips stay hidden) ---------- */
  var filters = $("#work-filters"), grid = $("#work-grid"), count = $("#work-count");
  if (filters && grid) {
    var chips = $$(".filter-chip", filters), cards = $$(".work-item", grid);
    filters.hidden = false;
    var applyFilter = function (key, announce) {
      var shown = 0;
      cards.forEach(function (c) { var on = key === "all" || c.getAttribute("data-cat") === key; c.hidden = !on; if (on) shown++; });
      chips.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-filter") === key ? "true" : "false"); });
      if (count && announce) count.textContent = "Showing " + shown + (shown === 1 ? " sample" : " samples") + ".";
    };
    chips.forEach(function (b) { b.addEventListener("click", function () { applyFilter(b.getAttribute("data-filter"), true); }); });
  }

  /* ---------- Quote form: posts to the Google Apps Script web app in #quote-form[data-endpoint]; empty endpoint falls back to mailto ---------- */
  var form = $("#quote-form");
  if (!form) return;
  var pkg = $("#f-pkg"), status = $("#form-status"), submitBtn = $("#f-submit");
  var wanted = (window.URLSearchParams && new URLSearchParams(window.location.search).get("package")) || "";
  if (wanted) {
    for (var w = 0; w < pkg.options.length; w++) if (pkg.options[w].text.indexOf(wanted) === 0) pkg.selectedIndex = w;
  }
  $$("[data-package]").forEach(function (a) {
    a.addEventListener("click", function () {
      var name = a.getAttribute("data-package");
      for (var i = 0; i < pkg.options.length; i++) if (pkg.options[i].text.indexOf(name) === 0) pkg.selectedIndex = i;
    });
  });
  function setStatus(kind, text) {
    status.className = "form-status" + (kind ? " is-" + kind : "");
    status.textContent = text;
  }
  function formValues() {
    var v = function (id) { return ($("#" + id).value || "").trim(); };
    return {
      name: v("f-name"), biz: v("f-biz"), email: v("f-email"),
      phone: v("f-phone"), msg: v("f-msg"), pkg: pkg.options[pkg.selectedIndex].text
    };
  }
  function mailtoFallback(vals, reason) {
    var subject = "Quote request: " + vals.pkg + (vals.biz ? " - " + vals.biz : "");
    var body = "Hello Distinct Contracting,\r\n\r\nI'd like a quote.\r\n\r\n" +
      "Name: " + vals.name + "\r\nBusiness: " + vals.biz + "\r\nEmail: " + vals.email + "\r\nPhone: " + vals.phone + "\r\nPackage: " + vals.pkg + "\r\n\r\nMessage:\r\n" + vals.msg + "\r\n";
    setStatus("pending", reason || "Opening your email app with a prefilled message to info@distinctcontract.com. Nothing is sent until you press send. If nothing opens, write to that address directly.");
    window.location.href = "mailto:info@distinctcontract.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  var endpoint = ((form.getAttribute("data-endpoint") || "").trim());
  var btnText = submitBtn ? $(".btn-text", submitBtn) : null;
  if (endpoint && btnText) btnText.textContent = "Send my request";
  function showResult(kind, text) {
    setStatus(kind, text);
    status.setAttribute("tabindex", "-1");
    status.focus({ preventScroll: false });
  }
  function showSendError(vals) {
    var subject = "Quote request: " + vals.pkg + (vals.biz ? " - " + vals.biz : "");
    var body = "Name: " + vals.name + "\r\nBusiness: " + vals.biz + "\r\nEmail: " + vals.email + "\r\nPhone: " + vals.phone + "\r\nPackage: " + vals.pkg + "\r\n\r\nMessage:\r\n" + vals.msg + "\r\n";
    status.className = "form-status is-error";
    status.textContent = "Sorry, we could not send that. Please check your connection and try again, or ";
    var a = document.createElement("a");
    a.href = "mailto:info@distinctcontract.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    a.textContent = "email us at info@distinctcontract.com";
    status.appendChild(a);
    status.appendChild(document.createTextNode("."));
    status.setAttribute("tabindex", "-1");
    status.focus();
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var gotcha = $("#f-gotcha");
    if (gotcha && gotcha.value) { setStatus("success", "Thanks, your request is in. We'll reply from info@distinctcontract.com."); return; }
    var vals = formValues();
    if (!endpoint) { mailtoFallback(vals); return; }
    if (submitBtn) submitBtn.disabled = true;
    setStatus("pending", "Sending your request\u2026");
    /* Simple request: form-encoded body, no custom headers, so the browser sends no CORS preflight. */
    var body = new URLSearchParams();
    body.append("Name", vals.name);
    body.append("Business", vals.biz);
    body.append("Email", vals.email);
    body.append("Phone", vals.phone);
    body.append("Package", vals.pkg);
    body.append("Message", vals.msg);
    body.append("Source", window.location.origin + window.location.pathname);
    body.append("_gotcha", "");
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 15000);
    fetch(endpoint, { method: "POST", body: body, signal: controller.signal })
      .then(function (res) {
        if (!res.ok || res.type === "opaque" || res.type === "error") throw new Error("http-" + res.status);
        return res.json(); /* throws if the body is not JSON (HTML error or sign-in page, empty, opaque) */
      })
      .then(function (data) {
        if (!data || data.ok !== true) throw new Error("rejected");
        showResult("success", "Thanks, your request is in. We'll reply from info@distinctcontract.com.");
        form.reset();
        pkg.selectedIndex = 1; /* Growth default */
      })
      .catch(function () { showSendError(vals); })
      .then(function () {
        clearTimeout(timer);
        if (submitBtn) submitBtn.disabled = false;
      });
  });
})();
