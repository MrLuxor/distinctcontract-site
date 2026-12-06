/* Distinct Contracting — Services page. Vanilla JS: word and scroll reveals, header state, mobile nav focus trap. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Split headings into words ---------- */
  function splitWords(el) {
    var idx = 0;
    (function wrap(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            var w = document.createElement("span"); w.className = "w";
            var s = document.createElement("span"); s.textContent = part;
            s.style.setProperty("--i", idx++);
            w.appendChild(s); frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) { wrap(child); }
      });
    })(el);
  }
  $$(".split").forEach(splitWords);

  /* ---------- Reveals (content visible until we arm animations) ---------- */
  function isInView(el) {
    var r = el.getBoundingClientRect();
    var vh = window.innerHeight || root.clientHeight;
    return r.top < vh * 0.94 && r.bottom > 0;
  }
  function startReveals() {
    var targets = $$(".reveal, .split");
    if (window.__revealFallback) { clearTimeout(window.__revealFallback); window.__revealFallback = null; }
    if (RM || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    targets.forEach(function (el) {
      if (isInView(el)) el.classList.add("in");
      else io.observe(el);
    });
    root.classList.add("anim");
  }
  startReveals();

  /* ---------- Navigation (mobile overlay with focus trap) ---------- */
  var toggle = $(".nav-toggle"), nav = $("#site-nav");
  var mainEl = $("#main"), footerEl = $(".site-footer"), mbar = $("#mbar"), skip = $(".skip-link");
  var lastFocus = null;
  function navFocusable() {
    var list = [toggle];
    $$("a, button", nav).forEach(function (el) {
      if (!el.disabled && el.getAttribute("aria-hidden") !== "true") list.push(el);
    });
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
    if (!open && !isOpen) return;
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
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    window.matchMedia("(min-width: 64rem)").addEventListener("change", function (m) { if (m.matches) setNav(false); });
  }

  /* ---------- Header state ---------- */
  var header = $("#header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 30); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
