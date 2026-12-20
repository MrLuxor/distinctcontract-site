/* Local preview: investor form accredited-investor basis (individual / entity).
   Qualifying categories are combined with "or": at least one qualifying category means the inquiry-received message.
   "None of these apply" is mutually exclusive with the qualifying categories and is disabled while any is selected. */
(function () {
  "use strict";
  var form = document.getElementById("investor-form");
  if (!form) return;
  var sets = Array.prototype.slice.call(form.querySelectorAll("[data-basis]"));
  var MSG_NONE = "Please select the statement or statements that apply to you, or select 'None of these apply.'";
  var MSG_CONFLICT = "Please review your selections. 'None of these apply' can't be selected together with a qualifying category.";

  function type() {
    var sel = form.querySelector('[name="investor_type"]:checked');
    return sel ? sel.value.toLowerCase() : "";
  }
  function inputs(fs) { return Array.prototype.slice.call(fs.querySelectorAll("input")); }
  function noneOf(fs) { return fs.querySelector("input[data-none]"); }
  function qualsChecked(fs) { return inputs(fs).filter(function (el) { return !el.hasAttribute("data-none") && el.checked; }); }

  // Disable "None of these apply" while a qualifying category in the same list is selected.
  function syncNone(fs) {
    var none = noneOf(fs);
    if (!none) return;
    var active = !fs.hidden;
    if (qualsChecked(fs).length) {
      none.checked = false;
      none.disabled = true;
      none.setAttribute("aria-disabled", "true");
      none.closest("label").classList.add("is-disabled");
    } else {
      none.disabled = !active;
      none.removeAttribute("aria-disabled");
      none.closest("label").classList.remove("is-disabled");
    }
  }
  function showSet(fs, on) {
    fs.hidden = !on;
    inputs(fs).forEach(function (el) { el.disabled = !on; });
    if (on) syncNone(fs);
  }
  function apply() {
    var t = type();
    sets.forEach(function (fs) { showSet(fs, fs.getAttribute("data-basis") === t); });
  }
  function clearSet(fs) {
    inputs(fs).forEach(function (el) { el.checked = false; });
    basisError(fs, "");
  }

  form.addEventListener("change", function (e) {
    if (e.target.name === "investor_type") {
      // Keep individual and entity paths separate: clear both lists when the type changes.
      sets.forEach(clearSet);
      apply();
      return;
    }
    if (e.target.type === "checkbox" && /^basis_/.test(e.target.name)) {
      var fs = e.target.closest("[data-basis]");
      if (!fs) return;
      if (e.target.checked) {
        if (e.target.hasAttribute("data-none")) {
          inputs(fs).forEach(function (el) { if (el !== e.target) el.checked = false; });
        } else {
          var none = noneOf(fs);
          if (none) none.checked = false;
        }
      }
      syncNone(fs);
      basisError(fs, "");
    }
  });
  form.addEventListener("reset", function () { setTimeout(function () { sets.forEach(clearSet); apply(); }, 0); });
  apply();

  function basisError(fs, msg) {
    var id = fs.getAttribute("data-basis") + "-basis-error";
    var box = document.getElementById(id);
    if (!box) {
      box = document.createElement("p");
      box.className = "form-status is-error local-error";
      box.id = id;
      box.setAttribute("role", "alert");
      fs.appendChild(box);
    }
    box.textContent = msg || "";
    box.hidden = !msg;
    inputs(fs).forEach(function (el) {
      if (msg) { el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", id); } else el.removeAttribute("aria-invalid");
    });
  }
  function fail(e, fs, msg) {
    e.preventDefault();
    e.stopImmediatePropagation();
    basisError(fs, msg);
    var status = document.getElementById("investor-status");
    if (status) { status.textContent = "Please fix the highlighted questions before sending."; status.classList.add("is-error"); }
    var first = inputs(fs).filter(function (el) { return !el.disabled; })[0] || inputs(fs)[0];
    if (first) first.focus();
  }

  // Runs before local-forms.js handles submit (capture phase).
  form.addEventListener("submit", function (e) {
    var t = type();
    sets.forEach(function (fs) { basisError(fs, ""); });
    form.removeAttribute("data-last-result");
    if (!t) return; // local-forms.js reports the missing individual/entity choice
    var fs = form.querySelector('[data-basis="' + t + '"]');
    if (!fs) return;
    var q = qualsChecked(fs).length;
    var none = noneOf(fs);
    var noneChecked = !!(none && none.checked);
    if (q && noneChecked) { fail(e, fs, MSG_CONFLICT); return; }
    if (!q && !noneChecked) { fail(e, fs, MSG_NONE); return; }
    form.setAttribute("data-last-result", noneChecked ? "not-qualified" : "qualifying");
  }, true);

  // After local-forms.js saves, show the inquiry-received or not-qualified message.
  form.addEventListener("submit", function () {
    setTimeout(function () {
      if (!form.hidden) return; // validation failed, form still shown
      var result = form.getAttribute("data-last-result");
      if (result !== "qualifying" && result !== "not-qualified") return;
      var none = result === "not-qualified";
      try {
        var KEY = "distinct-local-preview-submissions";
        var list = JSON.parse(localStorage.getItem(KEY) || "[]");
        if (Array.isArray(list) && list.length && list[list.length - 1].kind === "investor") {
          list[list.length - 1].result = none ? "not-qualified" : "qualifying-category-selected";
          localStorage.setItem(KEY, JSON.stringify(list));
        }
      } catch (err) {}
      var thanks = document.getElementById("investor-thanks");
      var nq = document.getElementById("investor-not-qualified");
      if (none) {
        if (thanks) thanks.hidden = true;
        if (nq) { nq.hidden = false; nq.setAttribute("tabindex", "-1"); nq.focus(); }
      } else {
        if (nq) nq.hidden = true;
        if (thanks) { thanks.hidden = false; }
      }
    }, 0);
  });

  var back = document.getElementById("investor-nq-back");
  if (back) back.addEventListener("click", function () {
    document.getElementById("investor-not-qualified").hidden = true;
    form.hidden = false;
    var st = document.getElementById("investor-status"); if (st) { st.textContent = ""; st.classList.remove("is-error"); }
    var first = form.querySelector("input:not([type=hidden])");
    if (first) first.focus();
  });
})();
