/* Share buttons on the listings index and dedicated listing pages.
   Uses the native share sheet when the browser supports it; otherwise copies
   the listing's canonical URL and shows "Link copied" for about 2.5 seconds. */
(function () {
  "use strict";
  var buttons = Array.prototype.slice.call(document.querySelectorAll("button[data-share-url]"));
  if (!buttons.length) return;

  function announce(btn, msg) {
    var live = btn.parentNode.querySelector(".share-status");
    if (!live) {
      live = document.createElement("span");
      live.className = "share-status sr-only";
      live.setAttribute("aria-live", "polite");
      btn.parentNode.appendChild(live);
    }
    live.textContent = "";
    setTimeout(function () { live.textContent = msg; }, 30);
  }

  function flash(btn, msg) {
    var label = btn.querySelector(".share-label") || btn;
    if (!btn.getAttribute("data-label")) btn.setAttribute("data-label", label.textContent);
    label.textContent = msg;
    btn.classList.add("is-copied");
    announce(btn, msg);
    clearTimeout(btn._shareTimer);
    btn._shareTimer = setTimeout(function () {
      label.textContent = btn.getAttribute("data-label");
      btn.classList.remove("is-copied");
    }, 2500);
  }

  function legacyCopy(url) {
    var ta = document.createElement("textarea");
    ta.value = url;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, url.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyLink(btn, url) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext !== false) {
      navigator.clipboard.writeText(url).then(function () { flash(btn, "Link copied"); }, function () {
        flash(btn, legacyCopy(url) ? "Link copied" : url);
      });
    } else {
      flash(btn, legacyCopy(url) ? "Link copied" : url);
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var url = btn.getAttribute("data-share-url");
      var title = btn.getAttribute("data-share-title") || document.title;
      if (typeof navigator.share === "function") {
        navigator.share({ title: title, url: url }).catch(function (err) {
          if (err && err.name === "AbortError") return;
          copyLink(btn, url);
        });
        return;
      }
      copyLink(btn, url);
    });
  });
})();
