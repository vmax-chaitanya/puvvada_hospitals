/* =====================================================================
   doctors.js – doctor directory on doctors.html
   Listing, search by name, speciality filter (select + chips),
   clear filters, URL ?speciality= deep links, details modal.
   ===================================================================== */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var PV = window.PV;
    if (!PV) return;
    var esc = PV.esc, has = PV.has, byId = PV.byId;
    var doctors = (PV.info.doctors || []).filter(function (d) { return has(d.name); });

    var grid = byId("doctorsGrid");
    var search = byId("doctorSearch");
    var select = byId("specialityFilter");
    var chips = byId("specialityChips");
    var clearBtn = byId("clearFilters");
    var note = byId("resultsNote");
    var empty = byId("doctorsEmpty");
    if (!grid) return;

    var state = { query: "", speciality: "" };

    /* Speciality options: union of configured specialities and doctor specialities */
    var specs = [];
    (PV.info.specialities || []).forEach(function (s) { if (has(s.name) && specs.indexOf(s.name) < 0) specs.push(s.name); });
    doctors.forEach(function (d) { if (has(d.speciality) && specs.indexOf(d.speciality) < 0) specs.push(d.speciality); });

    if (select) {
      select.innerHTML = '<option value="">All specialities</option>' + specs.map(function (s) { return '<option value="' + esc(s) + '">' + esc(s) + "</option>"; }).join("");
    }
    if (chips) {
      chips.innerHTML = '<button type="button" class="chip active" data-spec="">All</button>' +
        specs.map(function (s) { return '<button type="button" class="chip" data-spec="' + esc(s) + '">' + esc(s) + "</button>"; }).join("");
    }

    function normalise(v) { return String(v || "").toLowerCase().trim(); }

    function render() {
      var q = normalise(state.query);
      var list = doctors.filter(function (d) {
        var matchQ = !q || normalise(d.name).indexOf(q) >= 0 || normalise(d.speciality).indexOf(q) >= 0 || normalise(d.designation).indexOf(q) >= 0;
        var matchS = !state.speciality || normalise(d.speciality) === normalise(state.speciality);
        return matchQ && matchS;
      });
      grid.innerHTML = list.map(function (d) { return PV.doctorCard(d); }).join("");
      PV.staggerChildren(grid, 60);
      PV.initReveal();
      if (empty) empty.classList.toggle("hidden", list.length > 0);
      if (note) {
        var parts = [];
        if (state.speciality) parts.push("in " + state.speciality);
        if (q) parts.push('matching "' + state.query.trim() + '"');
        note.textContent = list.length + (list.length === 1 ? " doctor" : " doctors") + (parts.length ? " " + parts.join(" ") : "");
      }
      if (select) select.value = state.speciality;
      if (chips) Array.prototype.forEach.call(chips.querySelectorAll(".chip"), function (c) { c.classList.toggle("active", normalise(c.getAttribute("data-spec")) === normalise(state.speciality)); });
      if (clearBtn) clearBtn.classList.toggle("hidden", !state.speciality && !q);
    }

    /* Deep link: doctors.html?speciality=Paediatrics */
    try {
      var param = new URLSearchParams(window.location.search).get("speciality");
      if (param && specs.some(function (s) { return normalise(s) === normalise(param); })) state.speciality = specs.filter(function (s) { return normalise(s) === normalise(param); })[0];
    } catch (e) { /* ignore malformed query strings */ }

    if (search) search.addEventListener("input", function () { state.query = search.value; render(); });
    if (select) select.addEventListener("change", function () { state.speciality = select.value; render(); });
    if (chips) chips.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      state.speciality = chip.getAttribute("data-spec") || "";
      render();
    });
    if (clearBtn) clearBtn.addEventListener("click", function () {
      state.query = ""; state.speciality = "";
      if (search) search.value = "";
      render();
      if (search) search.focus();
    });
    var emptyClear = byId("emptyClear");
    if (emptyClear) emptyClear.addEventListener("click", function () { if (clearBtn) clearBtn.click(); });

    var count = byId("doctorCount");
    if (count) count.textContent = doctors.length;

    render();
  });
})();
