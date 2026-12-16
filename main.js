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
    function workFigure(item, index, wide) {
      var figure = document.createElement("figure");
      figure.className = "work-item";
      var img = document.createElement("img");
      img.src = item.src;
      if (item.srcset) img.srcset = item.srcset;
      img.sizes = wide ? "(max-width: 36rem) 92vw, 46vw" : "(max-width: 36rem) 92vw, (max-width: 68rem) 46vw, 30vw";
      img.width = item.width || 1600;
      img.height = item.height || 1066;
      img.alt = item.alt || "";
      if (index > 0) { img.loading = "lazy"; img.decoding = "async"; }
      var cap = document.createElement("figcaption");
      var name = document.createElement("span");
      name.className = "work-name";
      name.textContent = item.title || "";
      var kind = document.createElement("span");
      kind.className = "sample-kind";
      kind.textContent = item.caption || "";
      cap.appendChild(name);
      cap.appendChild(kind);
      figure.appendChild(img);
      figure.appendChild(cap);
      return figure;
    }
    for (var i = 0; i < workItems.length; i++) {
      var item = workItems[i];
      var next = workItems[i + 1];
      if (item.pair && next && next.pair) {
        var pair = document.createElement("div");
        pair.className = "work-pair";
        pair.appendChild(workFigure(item, i, true));
        pair.appendChild(workFigure(next, i + 1, true));
        galleryHost.appendChild(pair);
        i++;
      } else {
        galleryHost.appendChild(workFigure(item, i, false));
      }
    }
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
      intro.appendChild(document.createTextNode(". They are not photographs of the proposed Holland townhomes."));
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
            if (trade.holland) {
              p2.appendChild(document.createTextNode("No finished " + trade.label.toLowerCase() + " photographs are published yet. See the "));
              var a = document.createElement("a");
              a.href = "/projects.html#holland-townhomes";
              a.textContent = "proposed Holland townhomes";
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
})();
