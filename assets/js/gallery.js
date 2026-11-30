/* =====================================================================
   gallery.js – photo gallery on gallery.html
   Grid from information.js, category filters, lightbox with
   previous / next / close and keyboard navigation.
   ===================================================================== */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var PV = window.PV;
    if (!PV) return;
    var esc = PV.esc, has = PV.has, byId = PV.byId;
    var items = (PV.info.gallery || []).filter(function (g) { return has(g.image); });

    var grid = byId("galleryGrid");
    var filters = byId("galleryFilters");
    var empty = byId("galleryEmpty");
    if (!grid) return;

    if (!items.length) {
      grid.classList.add("hidden");
      if (filters) filters.classList.add("hidden");
      if (empty) empty.classList.remove("hidden");
      return;
    }

    /* Categories in order of first appearance */
    var categories = [];
    items.forEach(function (g) { if (has(g.category) && categories.indexOf(g.category) < 0) categories.push(g.category); });

    if (filters && categories.length > 1) {
      filters.innerHTML = '<button type="button" class="chip active" data-cat="">All photos</button>' +
        categories.map(function (c) { return '<button type="button" class="chip" data-cat="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");
    } else if (filters) {
      filters.classList.add("hidden");
    }

    /* Grid – every 7th item spans two columns to break the rhythm */
    grid.innerHTML = items.map(function (g, i) {
      var span = i % 7 === 0 ? " is-wide" : (i % 5 === 3 ? " is-tall" : "");
      return '<button type="button" class="gallery-item' + span + '" data-index="' + i + '" data-cat="' + esc(g.category || "") + '" aria-label="Open photo: ' + esc(g.title || "Hospital photo") + '">' +
        PV.img(g.image, g.title || "Hospital photo", 'loading="lazy" width="1200" height="900"') +
        '<span class="zoom"><i class="bi bi-arrows-fullscreen"></i></span>' +
        '<span class="gallery-cap">' + esc(g.title || "") + (has(g.category) ? "<small>" + esc(g.category) + "</small>" : "") + "</span>" +
      "</button>";
    }).join("");
    PV.staggerChildren(grid, 40);

    var tiles = Array.prototype.slice.call(grid.querySelectorAll(".gallery-item"));
    var visible = tiles.slice();

    function applyFilter(cat) {
      visible = [];
      tiles.forEach(function (t) {
        var show = !cat || t.getAttribute("data-cat") === cat;
        t.classList.toggle("is-hidden", !show);
        if (show) visible.push(t);
      });
      if (filters) Array.prototype.forEach.call(filters.querySelectorAll(".chip"), function (c) { c.classList.toggle("active", (c.getAttribute("data-cat") || "") === (cat || "")); });
      if (empty) empty.classList.toggle("hidden", visible.length > 0);
    }
    if (filters) filters.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (chip) applyFilter(chip.getAttribute("data-cat") || "");
    });

    /* ---------- Lightbox ---------------------------------------------- */
    document.body.insertAdjacentHTML("beforeend",
      '<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" aria-hidden="true">' +
        '<span class="lightbox-count" id="lightboxCount"></span>' +
        '<button type="button" class="lightbox-btn lightbox-close" id="lightboxClose" aria-label="Close"><i class="bi bi-x-lg"></i></button>' +
        '<button type="button" class="lightbox-btn lightbox-prev" id="lightboxPrev" aria-label="Previous photo"><i class="bi bi-chevron-left"></i></button>' +
        '<figure class="lightbox-figure"><img id="lightboxImg" src="" alt=""><figcaption id="lightboxCap"></figcaption></figure>' +
        '<button type="button" class="lightbox-btn lightbox-next" id="lightboxNext" aria-label="Next photo"><i class="bi bi-chevron-right"></i></button>' +
      "</div>");
    var box = byId("lightbox"), boxImg = byId("lightboxImg"), boxCap = byId("lightboxCap"), boxCount = byId("lightboxCount");
    var current = -1, lastFocus = null;

    function show(pos) {
      if (!visible.length) return;
      current = (pos + visible.length) % visible.length;
      var tile = visible[current];
      var g = items[parseInt(tile.getAttribute("data-index"), 10)];
      boxImg.src = g.image;
      boxImg.alt = g.title || "Hospital photo";
      boxCap.innerHTML = esc(g.title || "") + (has(g.category) ? "<small>" + esc(g.category) + "</small>" : "");
      boxCount.textContent = (current + 1) + " / " + visible.length;
      var single = visible.length < 2;
      byId("lightboxPrev").classList.toggle("hidden", single);
      byId("lightboxNext").classList.toggle("hidden", single);
    }
    function open(pos) {
      lastFocus = document.activeElement;
      show(pos);
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      byId("lightboxClose").focus();
    }
    function close() {
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    grid.addEventListener("click", function (e) {
      var tile = e.target.closest(".gallery-item");
      if (!tile) return;
      open(visible.indexOf(tile));
    });
    byId("lightboxClose").addEventListener("click", close);
    byId("lightboxPrev").addEventListener("click", function () { show(current - 1); });
    byId("lightboxNext").addEventListener("click", function () { show(current + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(current - 1);
      else if (e.key === "ArrowRight") show(current + 1);
    });

    /* Basic swipe support on touch devices */
    var touchX = null;
    box.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) show(dx > 0 ? current - 1 : current + 1);
      touchX = null;
    }, { passive: true });

    var count = byId("galleryCount");
    if (count) count.textContent = items.length;
  });
})();
