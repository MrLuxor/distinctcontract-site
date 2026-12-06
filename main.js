/* Distinct Contract — motion & interaction. Vanilla JS, no dependencies. */
(function () {
  "use strict";

  var root = document.documentElement;
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* ---------- Split headings into words ---------- */
  function splitWords(el) {
    var idx = 0;
    function wrap(node) {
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
    }
    wrap(el);
  }
  $$(".split").forEach(splitWords);

  /* ---------- Scroll reveals ---------- */
  var revealTargets = $$(".reveal, .split");
  function startReveals() {
    if (RM || !("IntersectionObserver" in window)) {
      revealTargets.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealTargets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Preloader / intro ---------- */
  var started = false;
  function start() {
    if (started) return; started = true;
    root.classList.add("is-loaded");
    startReveals();
    var loader = $(".loader");
    if (loader) setTimeout(function () { loader.style.display = "none"; }, 1300);
  }
  if (RM) {
    start();
  } else {
    var t0 = Date.now();
    var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 1800); })]).then(function () {
      setTimeout(start, Math.max(0, 1500 - (Date.now() - t0)));
    });
    setTimeout(start, 3200); // hard fallback
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = $(".nav-toggle"), nav = $("#site-nav");
  function setNav(open) {
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () { setNav(!document.body.classList.contains("nav-open")); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
  window.matchMedia("(min-width: 52rem)").addEventListener("change", function (m) { if (m.matches) setNav(false); });

  /* ---------- Scroll state: header, progress, parallax ---------- */
  var header = $("#header"), progress = $("#progress");
  var parallax = $$("[data-parallax]").map(function (el) { return { el: el, speed: parseFloat(el.getAttribute("data-parallax")) }; });
  var sy = window.scrollY, sySmooth = sy, maxScroll = 1, vh = window.innerHeight;
  function measure() { maxScroll = Math.max(1, root.scrollHeight - window.innerHeight); vh = window.innerHeight; }
  function onScroll() { sy = window.scrollY; }
  measure(); onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { measure(); sizeAurora(); updateTrack(); });
  window.addEventListener("load", measure);

  /* ---------- Cursor glow ---------- */
  var glow = $(".cursor-glow"), ring = $(".cursor-ring");
  var mx = -999, my = -999, gx = mx, gy = my, rx = mx, ry = my, cursorOn = false;
  var useCursor = FINE && !RM;
  if (useCursor) {
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      if (!cursorOn) { cursorOn = true; gx = rx = mx; gy = ry = my; root.classList.add("cursor-on"); }
    }, { passive: true });
    document.addEventListener("mouseleave", function () { root.classList.remove("cursor-on"); cursorOn = false; });
    document.addEventListener("mouseover", function (e) {
      var hit = e.target.closest && e.target.closest("a, button, .card, .aud, .faq-q, .tier");
      ring.classList.toggle("is-active", !!hit);
    });
  }

  /* ---------- Aurora canvas (hero) ---------- */
  var canvas = $("#aurora"), ctx = canvas.getContext("2d"), cw = 0, ch = 0, heroVisible = true;
  var SCALE = 0.5;
  function sizeAurora() {
    var r = canvas.getBoundingClientRect();
    cw = canvas.width = Math.max(2, Math.round(r.width * SCALE));
    ch = canvas.height = Math.max(2, Math.round(r.height * SCALE));
    if (RM) drawAurora(0);
  }
  var blobs = [
    { x: 0.78, y: 0.30, r: 0.55, sx: 0.00021, sy: 0.00017, ax: 0.10, ay: 0.12, c: "201,166,107", a: 0.22, p: 0 },
    { x: 0.20, y: 0.75, r: 0.50, sx: 0.00015, sy: 0.00023, ax: 0.12, ay: 0.09, c: "150,104,48",  a: 0.18, p: 2 },
    { x: 0.55, y: 0.95, r: 0.60, sx: 0.00019, sy: 0.00013, ax: 0.14, ay: 0.06, c: "227,204,157", a: 0.10, p: 4 },
    { x: 0.10, y: 0.15, r: 0.40, sx: 0.00025, sy: 0.00020, ax: 0.08, ay: 0.10, c: "110,80,40",   a: 0.14, p: 1 },
    { x: 0.92, y: 0.85, r: 0.38, sx: 0.00018, sy: 0.00027, ax: 0.07, ay: 0.08, c: "227,204,157", a: 0.07, p: 3 }
  ];
  var px = 0.5, py = 0.5, pxT = 0.5, pyT = 0.5;
  function drawAurora(t) {
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#070706"; ctx.fillRect(0, 0, cw, ch);
    ctx.globalCompositeOperation = "lighter";
    var m = Math.max(cw, ch);
    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i];
      var x = (b.x + Math.sin(t * b.sx * 6 + b.p) * b.ax + (i === 0 ? (px - 0.5) * 0.12 : 0)) * cw;
      var y = (b.y + Math.cos(t * b.sy * 6 + b.p) * b.ay + (i === 0 ? (py - 0.5) * 0.12 : 0)) * ch;
      var r = b.r * m * (1 + Math.sin(t * 0.0004 + b.p) * 0.08);
      var g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(" + b.c + "," + b.a + ")");
      g.addColorStop(0.5, "rgba(" + b.c + "," + (b.a * 0.3) + ")");
      g.addColorStop(1, "rgba(" + b.c + ",0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, cw, ch);
    }
    // slow light leak sweeping across the frame
    var sweep = ((t * 0.00005) % 1.6) - 0.3;
    var lg = ctx.createLinearGradient(cw * (sweep - 0.25), 0, cw * (sweep + 0.25), ch);
    lg.addColorStop(0, "rgba(255,236,200,0)");
    lg.addColorStop(0.5, "rgba(255,236,200,0.05)");
    lg.addColorStop(1, "rgba(255,236,200,0)");
    ctx.fillStyle = lg; ctx.fillRect(0, 0, cw, ch);
  }
  sizeAurora();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; }, { threshold: 0 }).observe($("#top"));
  }
  if (!RM) {
    $("#top").addEventListener("pointermove", function (e) {
      var r = e.currentTarget.getBoundingClientRect();
      pxT = (e.clientX - r.left) / r.width; pyT = (e.clientY - r.top) / r.height;
    }, { passive: true });
  }

  /* ---------- Main animation loop ---------- */
  var progVal = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    if (document.hidden) return;

    header.classList.toggle("scrolled", sy > 30);
    var p = Math.min(1, sy / maxScroll);
    if (Math.abs(p - progVal) > 0.0005) { progVal = p; progress.style.transform = "scaleX(" + p.toFixed(4) + ")"; }

    sySmooth = lerp(sySmooth, sy, 0.1);
    if (sySmooth < vh * 1.3) {
      for (var i = 0; i < parallax.length; i++) {
        parallax[i].el.style.translate = "0 " + (sySmooth * parallax[i].speed * -1).toFixed(2) + "px";
      }
    }

    if (heroVisible) {
      px = lerp(px, pxT, 0.04); py = lerp(py, pyT, 0.04);
      drawAurora(t);
    }

    if (useCursor && cursorOn) {
      gx = lerp(gx, mx, 0.09); gy = lerp(gy, my, 0.09);
      rx = lerp(rx, mx, 0.28); ry = lerp(ry, my, 0.28);
      glow.style.transform = "translate3d(" + gx.toFixed(1) + "px," + gy.toFixed(1) + "px,0)";
      ring.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
    }
  }
  if (RM) { drawAurora(0); } else { requestAnimationFrame(frame); }
  if (RM) {
    window.addEventListener("scroll", function () {
      header.classList.toggle("scrolled", window.scrollY > 30);
      progress.style.transform = "scaleX(" + Math.min(1, window.scrollY / maxScroll) + ")";
    }, { passive: true });
  }

  /* ---------- Magnetic buttons ---------- */
  if (useCursor) {
    $$(".magnetic").forEach(function (btn) {
      var label = $(".btn-text", btn);
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = "translate(" + (dx * 0.22).toFixed(1) + "px," + (dy * 0.32).toFixed(1) + "px)";
        if (label) label.style.transform = "translate(" + (dx * 0.1).toFixed(1) + "px," + (dy * 0.14).toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = ""; if (label) label.style.transform = "";
      });
    });
  }

  /* ---------- Price counter ---------- */
  var count = $("#count");
  if (count && !RM && "IntersectionObserver" in window) {
    var to = parseInt(count.getAttribute("data-to"), 10), fmt = function (n) { return n.toLocaleString("en-US"); };
    count.textContent = "0";
    var cio = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      cio.disconnect();
      var s = performance.now(), d = 2200;
      (function step(now) {
        var k = Math.min(1, (now - s) / d), eased = k === 1 ? 1 : 1 - Math.pow(2, -10 * k);
        count.textContent = fmt(Math.round(to * eased));
        if (k < 1) requestAnimationFrame(step);
      })(s);
    }, { threshold: 0.5 });
    cio.observe(count);
  }

  /* ---------- Deliverables showcase ---------- */
  var track = $("#track"), thumb = $("#thumb"), prev = $("#prev"), next = $("#next");
  function updateTrack() {
    var max = track.scrollWidth - track.clientWidth;
    var bar = thumb.parentNode.clientWidth;
    var w = Math.max(0.12, track.clientWidth / track.scrollWidth) * bar;
    var pos = max > 0 ? (track.scrollLeft / max) * (bar - w) : 0;
    thumb.style.width = w + "px";
    thumb.style.transform = "translateX(" + pos.toFixed(1) + "px)";
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft > max - 4;
  }
  track.addEventListener("scroll", function () { requestAnimationFrame(updateTrack); }, { passive: true });
  function step(dir) {
    var card = $(".card", track);
    var amount = card.getBoundingClientRect().width + 19;
    track.scrollBy({ left: dir * amount, behavior: RM ? "auto" : "smooth" });
  }
  prev.addEventListener("click", function () { step(-1); });
  next.addEventListener("click", function () { step(1); });

  var drag = null;
  track.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false, id: e.pointerId };
  });
  window.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 5) { drag.moved = true; track.classList.add("dragging"); try { track.setPointerCapture(drag.id); } catch (err) {} }
    if (drag.moved) track.scrollLeft = drag.left - dx;
  });
  function endDrag() { if (!drag) return; drag = null; track.classList.remove("dragging"); }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  $$(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  });
  updateTrack();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateTrack);

  /* ---------- FAQ accordion ---------- */
  var items = $$(".faq-item");
  items.forEach(function (item) {
    var btn = $(".faq-q", item);
    btn.addEventListener("click", function () {
      var open = !item.classList.contains("open");
      items.forEach(function (o) {
        var isThis = o === item;
        var shouldOpen = isThis ? open : false;
        o.classList.toggle("open", shouldOpen);
        $(".faq-q", o).setAttribute("aria-expanded", shouldOpen ? "true" : "false");
      });
    });
  });
})();
