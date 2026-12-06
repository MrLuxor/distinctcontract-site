/* Distinct Contracting — interaction & motion. Vanilla JS, no dependencies. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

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
    var targets = $$(".reveal, .split, .step");
    if (window.__revealFallback) { clearTimeout(window.__revealFallback); window.__revealFallback = null; }
    if (RM || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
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

  /* ---------- Scroll state ---------- */
  var header = $("#header"), progress = $("#progress");
  var parallax = $$("[data-parallax]").map(function (el) { return { el: el, speed: parseFloat(el.getAttribute("data-parallax")) }; });
  var sy = window.scrollY, sySmooth = sy, maxScroll = 1, vh = window.innerHeight;
  function measure() { maxScroll = Math.max(1, root.scrollHeight - window.innerHeight); vh = window.innerHeight; }
  measure();
  window.addEventListener("scroll", function () { sy = window.scrollY; }, { passive: true });
  window.addEventListener("load", measure);
  window.addEventListener("resize", function () { measure(); sizeMesh(); updateTrack(); });

  /* ---------- Cursor light ---------- */
  var glow = $(".cursor-glow"), mx = -999, my = -999, gx = 0, gy = 0, cursorOn = false;
  var useCursor = FINE && !RM;
  if (useCursor) {
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      if (!cursorOn) { cursorOn = true; gx = mx; gy = my; root.classList.add("cursor-on"); }
    }, { passive: true });
    document.addEventListener("mouseleave", function () { root.classList.remove("cursor-on"); cursorOn = false; });
  }

  /* ---------- Hero mesh: perspective grid + linked particles ---------- */
  var canvas = $("#mesh"), ctx = canvas.getContext("2d"), cw = 0, ch = 0, dpr = 1, heroVisible = true;
  var parts = [], hero = $("#top"), pm = { x: -9999, y: -9999, on: false };
  function sizeMesh() {
    var r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cw = canvas.width = Math.max(2, Math.round(r.width * dpr));
    ch = canvas.height = Math.max(2, Math.round(r.height * dpr));
    var n = Math.max(26, Math.min(80, Math.floor((r.width * r.height) / 20000)));
    parts = [];
    for (var i = 0; i < n; i++) {
      parts.push({ x: Math.random() * cw, y: Math.random() * ch * 0.7, vx: (Math.random() - 0.5) * 0.22 * dpr, vy: (Math.random() - 0.5) * 0.22 * dpr, r: (0.8 + Math.random() * 1.2) * dpr });
    }
    if (RM) drawMesh(0);
  }
  function drawMesh(t) {
    ctx.clearRect(0, 0, cw, ch);
    // ambient glows
    var g1 = ctx.createRadialGradient(cw * 0.82, ch * 0.2, 0, cw * 0.82, ch * 0.2, cw * 0.55);
    g1.addColorStop(0, "rgba(56,225,255,0.13)"); g1.addColorStop(1, "rgba(56,225,255,0)");
    ctx.fillStyle = g1; ctx.fillRect(0, 0, cw, ch);
    var g2 = ctx.createRadialGradient(cw * 0.1, ch * 0.7, 0, cw * 0.1, ch * 0.7, cw * 0.5);
    g2.addColorStop(0, "rgba(123,108,255,0.12)"); g2.addColorStop(1, "rgba(123,108,255,0)");
    ctx.fillStyle = g2; ctx.fillRect(0, 0, cw, ch);

    // perspective floor grid
    var hz = ch * 0.64, vx = cw * 0.5, cols = 22, rows = 12, off = ((t * 0.00018) % 1);
    ctx.lineWidth = Math.max(1, dpr * 0.8);
    for (var i = -cols; i <= cols; i++) {
      var bx = vx + i * cw * 0.09 * 1.4;
      var grad = ctx.createLinearGradient(0, hz, 0, ch);
      grad.addColorStop(0, "rgba(56,225,255,0)"); grad.addColorStop(1, "rgba(56,225,255,0.22)");
      ctx.strokeStyle = grad; ctx.beginPath(); ctx.moveTo(vx + (bx - vx) * 0.04, hz); ctx.lineTo(bx, ch); ctx.stroke();
    }
    for (var j = 0; j < rows; j++) {
      var k = (j + off) / rows, y = hz + (ch - hz) * k * k;
      ctx.strokeStyle = "rgba(56,225,255," + (0.03 + 0.2 * k * k).toFixed(3) + ")";
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke();
    }
    // horizon glow line
    var hg = ctx.createLinearGradient(0, 0, cw, 0);
    hg.addColorStop(0, "rgba(56,225,255,0)"); hg.addColorStop(0.5, "rgba(56,225,255,0.35)"); hg.addColorStop(1, "rgba(123,108,255,0)");
    ctx.strokeStyle = hg; ctx.beginPath(); ctx.moveTo(0, hz); ctx.lineTo(cw, hz); ctx.stroke();

    // particles + links
    var link = 130 * dpr, i2, j2, p, q, dx, dy, d;
    for (i2 = 0; i2 < parts.length; i2++) {
      p = parts[i2];
      if (!RM) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > cw) p.vx *= -1;
        if (p.y < 0 || p.y > hz) p.vy *= -1;
        if (pm.on) { dx = pm.x - p.x; dy = pm.y - p.y; d = Math.sqrt(dx * dx + dy * dy); if (d < 200 * dpr && d > 1) { p.x += (dx / d) * 0.25 * dpr; p.y += (dy / d) * 0.25 * dpr; } }
      }
      for (j2 = i2 + 1; j2 < parts.length; j2++) {
        q = parts[j2]; dx = p.x - q.x; dy = p.y - q.y; d = dx * dx + dy * dy;
        if (d < link * link) {
          ctx.strokeStyle = "rgba(110,200,255," + (0.16 * (1 - Math.sqrt(d) / link)).toFixed(3) + ")";
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      if (pm.on) {
        dx = pm.x - p.x; dy = pm.y - p.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < 170 * dpr) { ctx.strokeStyle = "rgba(56,225,255," + (0.35 * (1 - d / (170 * dpr))).toFixed(3) + ")"; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pm.x, pm.y); ctx.stroke(); }
      }
      ctx.fillStyle = "rgba(160,235,255,0.8)"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
    }
  }
  sizeMesh();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; }, { threshold: 0 }).observe(hero);
  }
  if (!RM) {
    hero.addEventListener("pointermove", function (e) {
      var r = canvas.getBoundingClientRect(); pm.x = (e.clientX - r.left) * dpr; pm.y = (e.clientY - r.top) * dpr; pm.on = true;
    }, { passive: true });
    hero.addEventListener("pointerleave", function () { pm.on = false; });
  }

  /* ---------- Frame loop ---------- */
  var progVal = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    header.classList.toggle("scrolled", sy > 30);
    var p = Math.min(1, sy / maxScroll);
    if (Math.abs(p - progVal) > 0.0005) { progVal = p; progress.style.transform = "scaleX(" + p.toFixed(4) + ")"; }
    sySmooth = lerp(sySmooth, sy, 0.1);
    if (sySmooth < vh * 1.3) {
      for (var i = 0; i < parallax.length; i++) parallax[i].el.style.translate = "0 " + (sySmooth * parallax[i].speed * -1).toFixed(2) + "px";
    }
    if (heroVisible) drawMesh(t);
    if (useCursor && cursorOn) {
      gx = lerp(gx, mx, 0.1); gy = lerp(gy, my, 0.1);
      glow.style.transform = "translate3d(" + gx.toFixed(1) + "px," + gy.toFixed(1) + "px,0)";
    }
  }
  if (RM) {
    drawMesh(0);
    window.addEventListener("scroll", function () {
      header.classList.toggle("scrolled", window.scrollY > 30);
      progress.style.transform = "scaleX(" + Math.min(1, window.scrollY / maxScroll) + ")";
    }, { passive: true });
  } else { requestAnimationFrame(frame); }

  /* ---------- Magnetic buttons ---------- */
  if (useCursor) {
    $$(".magnetic").forEach(function (btn) {
      var label = $(".btn-text", btn);
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = "translate(" + (dx * 0.16).toFixed(1) + "px," + (dy * 0.26).toFixed(1) + "px)";
        if (label) label.style.transform = "translate(" + (dx * 0.07).toFixed(1) + "px," + (dy * 0.1).toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; if (label) label.style.transform = ""; });
    });
  }


  /* ---------- Deliverables showcase ---------- */
  var track = $("#track"), thumb = $("#thumb"), prev = $("#prev"), next = $("#next");
  function updateTrack() {
    var max = track.scrollWidth - track.clientWidth, bar = thumb.parentNode.clientWidth;
    var w = Math.max(0.12, track.clientWidth / track.scrollWidth) * bar;
    thumb.style.width = w + "px";
    thumb.style.transform = "translateX(" + (max > 0 ? (track.scrollLeft / max) * (bar - w) : 0).toFixed(1) + "px)";
    prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft > max - 4;
  }
  track.addEventListener("scroll", function () { requestAnimationFrame(updateTrack); }, { passive: true });
  function step(dir) { track.scrollBy({ left: dir * ($(".card", track).getBoundingClientRect().width + 18), behavior: RM ? "auto" : "smooth" }); }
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
      card.style.setProperty("--mx", (e.clientX - r.left) + "px"); card.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  });
  updateTrack();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateTrack);

  /* ---------- Package comparison ---------- */
  var cmp = $("#cmp"), picks = $$("[data-pick]");
  function pick(name) {
    cmp.setAttribute("data-sel", name);
    picks.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-pick") === name ? "true" : "false"); });
    $$("[data-col]", cmp).forEach(function (c) { c.classList.toggle("sel", c.getAttribute("data-col") === name); });
  }
  picks.forEach(function (b) { b.addEventListener("click", function () { pick(b.getAttribute("data-pick")); }); });
  pick("growth");

  /* ---------- FAQ accordion ---------- */
  var items = $$(".faq-item");
  items.forEach(function (item) {
    $(".faq-q", item).addEventListener("click", function () {
      var open = !item.classList.contains("open");
      items.forEach(function (o) {
        var on = o === item ? open : false;
        o.classList.toggle("open", on);
        $(".faq-q", o).setAttribute("aria-expanded", on ? "true" : "false");
      });
    });
  });

  /* ---------- Quote form: Formspree when data-endpoint is set, otherwise mailto ---------- */
  /* Set the Formspree URL on #quote-form[data-endpoint], e.g. https://formspree.io/f/xxxxxxxx */
  var form = $("#quote-form"), pkg = $("#f-pkg"), status = $("#form-status"), submitBtn = $("#f-submit");
  $$("[data-package]").forEach(function (a) {
    a.addEventListener("click", function () {
      var name = a.getAttribute("data-package");
      for (var i = 0; i < pkg.options.length; i++) if (pkg.options[i].text.indexOf(name) === 0) pkg.selectedIndex = i;
      pick(name.toLowerCase());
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
    setStatus("pending", reason || "Opening your email app with a prefilled message to sage@distinctcontract.com. Nothing is sent until you press send. If nothing opens, write to that address directly.");
    window.location.href = "mailto:sage@distinctcontract.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  var endpoint = ((form.getAttribute("data-endpoint") || "").trim());
  var btnText = submitBtn ? $(".btn-text", submitBtn) : null;
  if (endpoint && btnText) btnText.textContent = "Send my brief";
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var gotcha = $("#f-gotcha");
    if (gotcha && gotcha.value) { setStatus("success", "Thank you. We will be in touch."); return; }
    var vals = formValues();
    var subject = "Quote request: " + vals.pkg + (vals.biz ? " - " + vals.biz : "");
    if ($("#f-subject")) $("#f-subject").value = subject;
    if (!endpoint) { mailtoFallback(vals); return; }
    if (submitBtn) submitBtn.disabled = true;
    setStatus("pending", "Sending your brief…");
    var payload = {
      Name: vals.name,
      Business: vals.biz,
      Email: vals.email,
      Phone: vals.phone,
      Package: vals.pkg,
      Message: vals.msg,
      _subject: subject,
      _gotcha: ""
    };
    fetch(endpoint, {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (res) {
      if (res.ok) {
        setStatus("success", "Thank you. We have received your brief and will reply at the email you provided.");
        form.reset();
        pkg.selectedIndex = 1; /* Growth default */
        if ($("#f-subject")) $("#f-subject").value = "Quote request";
        return;
      }
      return res.json().catch(function () { return {}; }).then(function () {
        throw new Error("formspree-" + res.status);
      });
    }).catch(function () {
      mailtoFallback(vals, "Opening your email app with a prefilled message to sage@distinctcontract.com. Nothing is sent until you press send. If nothing opens, write to that address directly.");
    }).then(function () {
      if (submitBtn) submitBtn.disabled = false;
    });
  });
})();
