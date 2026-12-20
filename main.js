/* Distinct Contracting — shared page behavior. Vanilla JS, no dependencies. */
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
    window.matchMedia("(min-width: 64rem)").addEventListener("change", function (m) { if (m.matches) setNav(false); });
  }

  /* ---------- Mobile action bar: only once the hero is out of view ---------- */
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

  /* ---------- Work gallery: one list in /assets/work/list.js ---------- */
  var galleryHost = document.getElementById("work-gallery");
  var workItems = Array.isArray(window.DC_WORK) ? window.DC_WORK : [];
  if (galleryHost && workItems.length) {
    var tradeNames = {};
    (Array.isArray(window.DC_TRADES) ? window.DC_TRADES : []).forEach(function (t) { tradeNames[t.id] = t.label; });
    function workFigure(item, index) {
      var land = (item.width || 1) >= (item.height || 1);
      var figure = document.createElement("figure");
      figure.className = "work-item " + (land ? "is-land" : "is-port");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "work-open";
      btn.setAttribute("data-index", String(index));
      var picture = document.createElement("picture");
      var source = document.createElement("source");
      source.type = "image/webp";
      source.srcset = item.webpset || "";
      var sizes = land ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw";
      source.sizes = sizes;
      var img = document.createElement("img");
      img.src = item.src;
      if (item.srcset) img.srcset = item.srcset;
      img.sizes = sizes;
      img.width = item.width || 1600;
      img.height = item.height || 1066;
      img.alt = item.alt || "";
      img.decoding = "async";
      if (index > 0) img.loading = "lazy";
      picture.appendChild(source);
      picture.appendChild(img);
      btn.appendChild(picture);
      var cap = document.createElement("figcaption");
      var kicker = document.createElement("span");
      kicker.className = "work-kicker";
      var tid = (item.trades || [])[0];
      kicker.textContent = tradeNames[tid] || "";
      var name = document.createElement("span");
      name.className = "work-name";
      name.textContent = item.caption || item.title || "";
      cap.appendChild(kicker);
      cap.appendChild(name);
      figure.appendChild(btn);
      figure.appendChild(cap);
      return figure;
    }
    for (var i = 0; i < workItems.length; i++) galleryHost.appendChild(workFigure(workItems[i], i));
    var credits = document.getElementById("work-credits");
    if (credits) {
      var intro = document.createElement("p");
      intro.appendChild(document.createTextNode("These photographs are jobs by Walters Home Repair & Renovations, used with their approval from the "));
      var fb = document.createElement("a");
      fb.href = "https://www.facebook.com/people/Walters-Home-Repair-Renovations-LLC/61580035062346/";
      fb.target = "_blank";
      fb.rel = "noopener";
      fb.textContent = "Walters Facebook page";
      intro.appendChild(fb);
      intro.appendChild(document.createTextNode("."));
      credits.appendChild(intro);
    }

    /* ---------- Trade filter ---------- */
    var filterHost = document.getElementById("work-filters");
    var emptyHost = document.getElementById("work-empty");
    var trades = Array.isArray(window.DC_TRADES) ? window.DC_TRADES : [];
    if (filterHost && trades.length) {
      var figures = $$(".work-item", galleryHost);
      var buttons = [];
      function countFor(id) {
        return workItems.filter(function (it) { return (it.trades || []).indexOf(id) !== -1; }).length;
      }
      function makeButton(id, label, count) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "trade-filter";
        b.setAttribute("data-trade", id);
        b.setAttribute("aria-pressed", "false");
        b.appendChild(document.createTextNode(label));
        var c = document.createElement("span");
        c.className = "trade-count";
        c.textContent = String(count);
        c.setAttribute("aria-hidden", "true");
        b.appendChild(c);
        b.addEventListener("click", function () { apply(id, true); });
        filterHost.appendChild(b);
        buttons.push(b);
      }
      makeButton("all", "All work", workItems.length);
      trades.forEach(function (t) { makeButton(t.id, t.label, countFor(t.id)); });

      function apply(id, updateHash) {
        var trade = null;
        trades.forEach(function (t) { if (t.id === id) trade = t; });
        if (id !== "all" && !trade) id = "all";
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-trade") === id ? "true" : "false"); });
        var shown = 0;
        figures.forEach(function (fig, i) {
          var it = workItems[i];
          var on = id === "all" || (it.trades || []).indexOf(id) !== -1;
          fig.hidden = !on;
          if (on) shown++;
        });
        if (emptyHost) {
          emptyHost.textContent = "";
          if (shown === 0 && trade) {
            emptyHost.hidden = false;
            var p = document.createElement("p");
            p.className = "work-empty-title";
            p.textContent = trade.label + ": photographs coming soon.";
            emptyHost.appendChild(p);
            var p2 = document.createElement("p");
            if (trade.proposal) {
              p2.appendChild(document.createTextNode("No finished " + trade.label.toLowerCase() + " photographs are published yet. See the "));
              var a = document.createElement("a");
              a.href = "/projects.html#townhouse-horseshoe";
              a.textContent = "Townhouse development concept";
              p2.appendChild(a);
              p2.appendChild(document.createTextNode(", a project that is still a proposal."));
            } else {
              p2.appendChild(document.createTextNode("No finished " + trade.label.toLowerCase() + " photographs are published yet. Ask about " + trade.label.toLowerCase() + " work at "));
              var m = document.createElement("a");
              m.href = "mailto:info@distinctcontract.com?subject=Walters%20quote%20request";
              m.textContent = "info@distinctcontract.com";
              p2.appendChild(m);
              p2.appendChild(document.createTextNode("."));
            }
            emptyHost.appendChild(p2);
          } else {
            emptyHost.hidden = true;
          }
        }
        galleryHost.hidden = shown === 0;
        var status = document.getElementById("work-filter-status");
        if (status) status.textContent = shown === 0 ? "" : (shown + (shown === 1 ? " photograph" : " photographs") + (trade ? " for " + trade.label.toLowerCase() : "") + ".");
        if (updateHash) {
          var url = location.pathname + location.search + (id === "all" ? "" : "#trade-" + id);
          if (history.replaceState) history.replaceState(null, "", url);
        }
      }
      function fromHash() {
        var h = location.hash.replace(/^#/, "");
        apply(h.indexOf("trade-") === 0 ? h.slice(6) : "all", false);
      }
      fromHash();
      window.addEventListener("hashchange", fromHash);

      var dialog = document.getElementById("lightbox");
      if (dialog && typeof dialog.showModal === "function") {
        var lbImg = dialog.querySelector("img");
        var lbCap = dialog.querySelector("figcaption");
        var lbCount = dialog.querySelector(".lb-count");
        var opener = null;
        var current = 0;
        function visibleItems() {
          var list = [];
          figures.forEach(function (fig, idx) { if (!fig.hidden) list.push(idx); });
          return list;
        }
        function pad(n) { return (n < 10 ? "0" : "") + n; }
        function showAt(listIndex) {
          var list = visibleItems();
          if (!list.length) return;
          current = (listIndex + list.length) % list.length;
          var item = workItems[list[current]];
          var src = (item.webpset || item.srcset || item.src).split(",").pop().trim().split(" ")[0];
          lbImg.src = src;
          lbImg.width = item.width || 1600;
          lbImg.height = item.height || 1066;
          lbImg.alt = item.alt || "";
          lbCap.textContent = item.caption || item.title || "";
          lbCount.textContent = pad(current + 1) + " / " + pad(list.length);
          var neighbor = workItems[list[(current + 1) % list.length]];
          if (neighbor) { var pre = new Image(); pre.src = (neighbor.webpset || neighbor.src || "").split(",").pop().trim().split(" ")[0]; }
        }
        function openAt(index) {
          var list = visibleItems();
          var at = list.indexOf(index);
          if (at < 0) at = 0;
          showAt(at);
          opener = document.activeElement;
          dialog.showModal();
        }
        figures.forEach(function (fig, idx) {
          var b = $(".work-open", fig);
          if (b) b.addEventListener("click", function () { openAt(idx); });
        });
        $(".lb-prev", dialog).addEventListener("click", function () { showAt(current - 1); });
        $(".lb-next", dialog).addEventListener("click", function () { showAt(current + 1); });
        $(".lb-close", dialog).addEventListener("click", function () { dialog.close(); });
        dialog.addEventListener("close", function () {
          if (opener && opener.focus) opener.focus();
        });
        dialog.addEventListener("keydown", function (e) {
          if (e.key === "ArrowRight") { e.preventDefault(); showAt(current + 1); }
          else if (e.key === "ArrowLeft") { e.preventDefault(); showAt(current - 1); }
        });
        var touchX = 0;
        dialog.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
        dialog.addEventListener("touchend", function (e) {
          var dx = e.changedTouches[0].clientX - touchX;
          if (Math.abs(dx) < 40) return;
          showAt(dx < 0 ? current + 1 : current - 1);
        }, { passive: true });
      }
    }
  }

  /* ---------- Projects registry: keep every form's community list in sync ---------- */
  var projects = Array.isArray(window.DC_PROJECTS) ? window.DC_PROJECTS : [];
  $$("[data-project-choices]").forEach(function (host) {
    projects.forEach(function (project) {
      if (!project || !project.id || !project.name) return;
      if (host.querySelector('input[name="projects"][value="' + project.id + '"]')) return;
      var label = document.createElement("label");
      label.className = "choice";
      var input = document.createElement("input");
      input.type = "checkbox";
      input.name = "projects";
      input.value = project.id;
      var span = document.createElement("span");
      span.textContent = project.name;
      label.appendChild(input);
      label.appendChild(span);
      host.appendChild(label);
    });
  });

  var cfg = window.DC_CONFIG || {};
  var endpoint = String(cfg.endpoint || "").trim();

  function countLabel(n) {
    n = Number(n) || 0;
    if (n === 1) return "1 person on the waitlist";
    return n + " people on the waitlist";
  }
  function paintCounts(state, counts) {
    $$("[data-count-for]").forEach(function (el) {
      var id = el.getAttribute("data-count-for");
      if (el.classList.contains("neon")) {
        el.textContent = "";
        if (state === "off" || state === "error") {
          var off = document.createElement("span");
          off.className = "neon-label";
          off.textContent = state === "off" ? "Priority list" : "Live count unavailable right now";
          el.appendChild(off);
          return;
        }
        var c = counts && Object.prototype.hasOwnProperty.call(counts, id) ? Number(counts[id]) || 0 : 0;
        var num = document.createElement("span");
        num.className = "neon-num";
        num.textContent = String(c);
        var lab = document.createElement("span");
        lab.className = "neon-label";
        lab.textContent = c === 1 ? "person on the priority list" : "people on the priority list";
        el.appendChild(num);
        el.appendChild(lab);
        return;
      }
      if (state === "off") { el.textContent = "Priority list"; return; }
      if (state === "error") { el.textContent = "The live count isn’t available right now."; return; }
      var n = counts && Object.prototype.hasOwnProperty.call(counts, id) ? counts[id] : 0;
      el.textContent = countLabel(n);
    });
  }
  function parseBody(text) {
    var clean = String(text || "").replace(/^\)\]\}',?\s*/, "");
    return JSON.parse(clean);
  }
  function loadCounts() {
    if (!$$("[data-count-for]").length) return Promise.resolve();
    if (!endpoint) { paintCounts("off"); return Promise.resolve(); }
    var sep = endpoint.indexOf("?") >= 0 ? "&" : "?";
    var url = endpoint + sep + "action=counts&t=" + Date.now();
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 12000);
    return fetch(url, { method: "GET", signal: controller.signal, headers: { "Accept": "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("http");
        return res.text();
      })
      .then(function (text) {
        var data = parseBody(text);
        if (!data || data.ok !== true || !data.counts || typeof data.counts !== "object") throw new Error("bad");
        paintCounts("ok", data.counts);
      })
      .catch(function () { paintCounts("error"); })
      .then(function () { clearTimeout(timer); });
  }
  loadCounts();

  function projectBoxes(form) {
    return $$('input[name="projects"]', form);
  }
  function selectedProjects(form) {
    return projectBoxes(form).filter(function (box) { return box.checked; }).map(function (box) { return box.value; });
  }
  function validateProjects(form) {
    var boxes = projectBoxes(form);
    if (!boxes.length) return true;
    var any = boxes.some(function (box) { return box.checked; });
    boxes[0].setCustomValidity(any ? "" : "Choose at least one community.");
    return any;
  }
  function selectOnly(form, id) {
    var boxes = projectBoxes(form);
    var matched = false;
    boxes.forEach(function (box) {
      var on = box.value === id;
      box.checked = on;
      if (on) matched = true;
    });
    if (!matched && boxes.length === 1) boxes[0].checked = true;
    validateProjects(form);
  }

  var wanted = "";
  try { wanted = new URLSearchParams(window.location.search).get("project") || ""; } catch (err) { wanted = ""; }
  if (wanted) {
    $$("form.js-store").forEach(function (form) { selectOnly(form, wanted); });
  }
  $$("[data-select-project]").forEach(function (link) {
    link.addEventListener("click", function () {
      var id = link.getAttribute("data-select-project");
      var form = $("#renter-form") || $(".js-store");
      if (form && id) selectOnly(form, id);
    });
  });

  function mailtoHref(kind, fields) {
    var subject = kind === "employer" ? "Employer housing inquiry" : "Priority list";
    var lines = [];
    Object.keys(fields).forEach(function (key) {
      if (key.charAt(0) === "_") return;
      lines.push(key + ": " + fields[key]);
    });
    var body = "Hello Distinct Contracting,\r\n\r\n" + lines.join("\r\n") + "\r\n";
    return "mailto:info@distinctcontract.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  function setStatus(status, kind, text) {
    status.className = "form-status" + (kind ? " is-" + kind : "");
    status.textContent = text;
  }
  function showThanks(form) {
    var thanks = form.parentElement && $(".form-thanks", form.parentElement);
    form.hidden = true;
    if (!thanks) return;
    thanks.hidden = false;
    thanks.setAttribute("tabindex", "-1");
    thanks.focus();
  }

  $$("form.js-store").forEach(function (form) {
    var status = $(".form-status", form);
    var submitBtn = $('button[type="submit"]', form);
    var kind = form.getAttribute("data-kind") || "renter";
    projectBoxes(form).forEach(function (box) {
      box.addEventListener("change", function () { validateProjects(form); });
    });
    if (!endpoint && submitBtn) {
      var label = $(".btn-text", submitBtn);
      if (label) label.textContent = kind === "employer" ? "Email this inquiry" : "Email my details";
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      validateProjects(form);
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var hp = form.elements._hp;
      if (hp && String(hp.value || "").trim()) { showThanks(form); return; }

      var fields = { kind: kind, page: window.location.pathname };
      $$("input, select, textarea", form).forEach(function (el) {
        if (!el.name || el.name === "_hp" || el.type === "checkbox" || el.type === "submit") return;
        fields[el.name] = String(el.value || "").trim();
      });
      fields.projects = selectedProjects(form).join(", ");

      if (!endpoint) {
        setStatus(status, "pending", "Opening your email app with a message to info@distinctcontract.com. Nothing is sent until you press send.");
        window.location.href = mailtoHref(kind, fields);
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      setStatus(status, "pending", "Saving your details…");
      var body = new URLSearchParams();
      Object.keys(fields).forEach(function (key) { body.append(key, fields[key]); });
      body.append("_hp", "");
      var controller = new AbortController();
      var timer = setTimeout(function () { controller.abort(); }, 15000);
      fetch(endpoint, { method: "POST", body: body, signal: controller.signal, headers: { "Accept": "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error("http");
          return res.text();
        })
        .then(function (text) {
          var data = parseBody(text);
          if (!data || data.ok !== true) throw new Error("rejected");
          if (data.counts) paintCounts("ok", data.counts);
          else loadCounts();
          showThanks(form);
        })
        .catch(function () {
          var link = document.createElement("a");
          link.href = mailtoHref(kind, fields);
          link.textContent = "email info@distinctcontract.com";
          status.className = "form-status is-error";
          status.textContent = "We couldn’t save that. Check your connection and try again, or ";
          status.appendChild(link);
          status.appendChild(document.createTextNode("."));
          status.setAttribute("tabindex", "-1");
          status.focus();
        })
        .then(function () {
          clearTimeout(timer);
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  });

  /* ---------- Header surface, scroll reveal, trades preview ---------- */
  var header = document.getElementById("header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 80); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  var motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (motionOK && "IntersectionObserver" in window) {
    var seen = new Map();
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        revealIO.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    $$("[data-reveal]").forEach(function (el) {
      var parent = el.parentElement;
      var n = seen.get(parent) || 0;
      if (n < 6) el.style.transitionDelay = (n * 60) + "ms";
      seen.set(parent, n + 1);
      revealIO.observe(el);
    });
  } else {
    $$("[data-reveal]").forEach(function (el) { el.classList.add("is-in"); });
  }
  var floater = document.querySelector(".trade-float");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 64rem)");
  if (floater && finePointer.matches) {
    var floatImg = $("img", floater);
    var tx = 0, ty = 0, cy = 0, rafId = 0, following = false;
    var fw = 360, fh = 450, dockX = 0;
    floater.classList.add("docked");
    // Size the preview box to the photo's own proportions so the whole photo shows without bars or cropping,
    // and keep the preview to the right of every description in the list.
    function fitBox() {
      var ratio = (floatImg.naturalWidth && floatImg.naturalHeight) ? floatImg.naturalWidth / floatImg.naturalHeight : 0.8;
      var maxW = 360, maxH = Math.min(450, window.innerHeight - 16);
      var right = 0;
      $$(".trade-index .trade-scope").forEach(function (el) {
        var rg = document.createRange();
        rg.selectNodeContents(el);
        var rects = rg.getClientRects();
        for (var i = 0; i < rects.length; i++) right = Math.max(right, rects[i].right);
      });
      var avail = window.innerWidth - 16 - (right + 16);
      if (avail > 80) maxW = Math.min(maxW, avail);
      fw = maxW; fh = fw / ratio;
      if (fh > maxH) { fh = maxH; fw = fh * ratio; }
      fw = Math.round(fw); fh = Math.round(fh);
      floater.style.width = fw + "px";
      floater.style.height = fh + "px";
      dockX = window.innerWidth - fw - 16;
    }
    function place(y) {
      tx = dockX;
      ty = Math.max(8, Math.min(window.innerHeight - fh - 8, y));
      floater.style.transform = "translate3d(" + tx + "px," + ty + "px,0)";
    }
    function tick() {
      if (!following) { rafId = 0; return; }
      place(ty + (cy - ty) * 0.18);
      rafId = requestAnimationFrame(tick);
    }
    function show(row) {
      floatImg.src = row.getAttribute("data-preview");
      floatImg.alt = "";
      floater.classList.toggle("fit-contain", row.getAttribute("data-preview-fit") === "contain");
      if (floatImg.complete && floatImg.naturalWidth) fitBox();
    }
    floatImg.addEventListener("load", function () {
      fitBox();
      place(ty);
    });
    window.addEventListener("resize", function () { fitBox(); place(ty); });
    $$(".trade-row[data-preview]").forEach(function (row) {
      row.addEventListener("pointerenter", function (e) {
        if (!finePointer.matches) return;
        show(row);
        floater.classList.add("is-on");
        following = true;
        cy = e.clientY - 40;
        place(cy);
        if (!rafId && motionOK) rafId = requestAnimationFrame(tick);
      });
      row.addEventListener("pointermove", function (e) {
        cy = e.clientY - 60;
        if (!motionOK) place(cy);
      });
      row.addEventListener("pointerleave", function () {
        following = false;
        floater.classList.remove("is-on");
      });
      row.addEventListener("focus", function () {
        show(row);
        var box = row.getBoundingClientRect();
        following = false;
        floater.classList.add("is-on");
        place(box.top + box.height / 2 - fh / 2);
      });
      row.addEventListener("blur", function () { floater.classList.remove("is-on"); });
    });
  }
})();
