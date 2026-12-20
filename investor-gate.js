/* Local preview: show the accredited-investor disclaimer before the investor inquiry form can be filled.
   The disclaimer appears on every visit to the form and on every click of a link to the investor inquiry.
   No saved acknowledgement is used to skip it. */
(function () {
  "use strict";
  var dlg = document.getElementById("investor-disclaimer");
  var form = document.getElementById("investor-form");
  if (!dlg || !form || typeof dlg.showModal !== "function") return;
  var opener = null;
  var unlocked = false; // only the Continue button in this page view unlocks the form

  // Remove any earlier saved acknowledgement so it cannot skip the disclaimer.
  try { sessionStorage.removeItem("distinct-investor-disclaimer-ack"); } catch (e) {}

  function lock(on) {
    if (on) { form.setAttribute("inert", ""); form.classList.add("inv-gate-locked"); }
    else { form.removeAttribute("inert"); form.classList.remove("inv-gate-locked"); }
    unlocked = !on;
  }
  function open(from) {
    lock(true);
    if (dlg.open) return;
    opener = from || document.activeElement;
    dlg.showModal();
    var c = document.getElementById("inv-disc-continue");
    if (c) c.focus();
  }
  function cameFromListing() {
    return new URLSearchParams(location.search).get("from") === "listing";
  }
  function goBack() {
    if (dlg.open) dlg.close();
    lock(true);
    var ref = document.referrer || "";
    var sameSite = ref.indexOf(location.origin + "/") === 0 && ref.split("#")[0] !== (location.origin + location.pathname + location.search);
    if (sameSite && history.length > 1) { history.back(); return; }
    // Direct visit with no same-site page to return to: leave the Invest page for the home page.
    location.href = "/";
  }

  // True when a link's destination is the investor inquiry on invest.html (any path form, any query string).
  function isInquiryLink(a) {
    if (!a || !a.getAttribute("href")) return false;
    if (a.hasAttribute("download") || (a.target && a.target !== "_self")) return false;
    var u;
    try { u = new URL(a.getAttribute("href"), location.href); } catch (e) { return false; }
    if (u.origin !== location.origin) return false;
    var p = u.pathname.replace(/\/index\.html$/, "/");
    var here = location.pathname.replace(/\/index\.html$/, "/");
    var onInvest = /(^|\/)invest(\.html)?\/?$/.test(here);
    var toInvest = /(^|\/)invest(\.html)?\/?$/.test(p) || (p === here && onInvest);
    if (!toInvest) return false;
    if (u.hash === "#investor-inquiry") return true;
    return false;
  }

  lock(true);

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!isInquiryLink(a)) return;
    e.preventDefault();
    var u = new URL(a.getAttribute("href"), location.href);
    var next = u.pathname + u.search + "#investor-inquiry";
    if (location.pathname + location.search + location.hash !== next) {
      // Keep the query string (for example ?from=listing) and add a history entry.
      history.pushState(null, "", next);
    }
    var sec = document.getElementById("investor-inquiry");
    if (sec) sec.scrollIntoView();
    open(a);
  });

  // Block interaction with the locked form and show the disclaimer instead.
  ["focusin", "pointerdown"].forEach(function (type) {
    form.addEventListener(type, function (e) {
      if (unlocked && !dlg.open) return;
      if (e.target && e.target.blur) e.target.blur();
      open(null);
    }, true);
  });
  form.addEventListener("submit", function (e) {
    if (unlocked && !dlg.open) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    open(null);
  }, true);

  document.getElementById("inv-disc-continue").addEventListener("click", function () {
    lock(false);
    dlg.close();
    var first = form.querySelector("input:not([type=hidden]), select, textarea");
    var sec = document.getElementById("investor-inquiry");
    if (sec) sec.scrollIntoView();
    if (first) first.focus({ preventScroll: true });
  });
  document.getElementById("inv-disc-back").addEventListener("click", goBack);
  dlg.addEventListener("cancel", function (e) { e.preventDefault(); goBack(); });

  // Every load of the Invest page shows the disclaimer first, with or without #investor-inquiry.
  function directLoad() {
    setTimeout(function () {
      if (location.hash === "#investor-inquiry" || cameFromListing()) {
        var sec = document.getElementById("investor-inquiry"); if (sec) sec.scrollIntoView();
      }
      open(null);
    }, 50);
  }
  directLoad();
  window.addEventListener("hashchange", function () {
    if (location.hash === "#investor-inquiry") open(null);
  });
  // Restored from the back/forward cache: lock again and show the disclaimer if the form URL is showing.
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    lock(true);
    if (dlg.open) dlg.close();
    directLoad();
  });
})();
