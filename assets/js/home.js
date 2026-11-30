/* =====================================================================
   home.js – dynamic sections on index.html
   Specialities, featured doctors, why choose us, facilities,
   patient care, gallery preview, contact summary and map.
   Every section hides itself when its data is empty.
   ===================================================================== */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var PV = window.PV;
    if (!PV) return;
    var INFO = PV.info, esc = PV.esc, has = PV.has, byId = PV.byId;
    var hospital = INFO.hospital || {}, contact = INFO.contact || {};

    /* Hero + intro imagery and text ---------------------------------- */
    var hero = byId("heroImage");
    if (hero) hero.src = hospital.heroImage || PV.placeholder;
    var intro = byId("introImage");
    if (intro) intro.src = hospital.aboutImage || PV.placeholder;
    var why = byId("whyImage");
    if (why) why.src = hospital.whyChooseImage || PV.placeholder;

    var badge = byId("heroBadge");
    if (badge) { if (has(hospital.highlightBadge)) badge.querySelector("span:last-child").textContent = hospital.highlightBadge; else badge.classList.add("hidden"); }

    /* Quick strip: emergency / hours / WhatsApp ----------------------- */
    var strip = byId("quickStrip");
    if (strip) {
      var items = "";
      if (has(contact.emergencyPhone)) items += '<a class="quick-item is-emergency" href="' + esc(PV.telUrl(contact.emergencyPhone)) + '"><span class="ic"><i class="bi bi-plus-circle-fill"></i></span><span><small>Emergency, any hour</small><strong>' + esc(contact.emergencyPhone) + "</strong></span></a>";
      var hours = (contact.workingHours || [])[0];
      if (hours && has(hours.time)) items += '<a class="quick-item" href="contact.html#hours"><span class="ic"><i class="bi bi-clock-fill"></i></span><span><small>' + esc(hours.days || "Working hours") + "</small><strong>" + esc(hours.time) + "</strong></span></a>";
      var wa = PV.whatsappUrl();
      if (wa) items += '<a class="quick-item" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer"><span class="ic"><i class="bi bi-whatsapp"></i></span><span><small>Book on WhatsApp</small><strong>' + esc(INFO.appointment && INFO.appointment.buttonText || "Book appointment") + "</strong></span></a>";
      else if (has(PV.primaryPhone())) items += '<a class="quick-item" href="' + esc(PV.telUrl(PV.primaryPhone())) + '"><span class="ic"><i class="bi bi-telephone-fill"></i></span><span><small>Call to book</small><strong>' + esc(PV.primaryPhone()) + "</strong></span></a>";
      if (items) strip.querySelector(".quick-strip-inner").innerHTML = items;
      else { strip.classList.add("hidden"); var after = document.querySelector(".after-strip"); if (after) after.classList.remove("after-strip"); }
    }

    /* Intro bullet points: first three specialities ------------------- */
    var introPoints = byId("introPoints");
    if (introPoints) {
      var pts = (INFO.whyChooseUs || []).slice(0, 3).map(function (w) { return '<li><i class="bi bi-check-circle-fill"></i><span><strong>' + esc(w.title) + "</strong>" + (has(w.description) ? " – " + esc(w.description) : "") + "</span></li>"; }).join("");
      introPoints.innerHTML = pts;
      if (!pts) introPoints.classList.add("hidden");
    }

    /* Specialities ---------------------------------------------------- */
    if (PV.hideIfEmpty("specialities", INFO.specialities)) {
      byId("specialitiesGrid").innerHTML = INFO.specialities.map(function (s) {
        return '<a class="spec-card" href="doctors.html?speciality=' + encodeURIComponent(s.name) + '">' +
          '<span class="icon-tile"><i class="bi ' + esc(s.icon || "bi-plus-circle") + '"></i></span>' +
          "<h3>" + esc(s.name) + "</h3>" +
          (has(s.description) ? "<p>" + esc(s.description) + "</p>" : "") +
          '<span class="card-link">Find a doctor <i class="bi bi-arrow-right"></i></span>' +
        "</a>";
      }).join("");
      PV.staggerChildren(byId("specialitiesGrid"));
    }

    /* Featured doctors ------------------------------------------------ */
    var featured = (INFO.doctors || []).filter(function (d) { return d.featured && has(d.name); });
    if (!featured.length) featured = (INFO.doctors || []).filter(function (d) { return has(d.name); }).slice(0, 3);
    if (PV.hideIfEmpty("featuredDoctors", featured)) {
      byId("featuredDoctorsGrid").innerHTML = featured.slice(0, 6).map(function (d) { return PV.doctorCard(d, { compact: true }); }).join("");
      PV.staggerChildren(byId("featuredDoctorsGrid"));
    }

    /* Why choose us --------------------------------------------------- */
    if (PV.hideIfEmpty("whyChoose", INFO.whyChooseUs)) {
      byId("whyList").innerHTML = INFO.whyChooseUs.map(function (w) {
        return '<div class="feature-item"><span class="icon-tile"><i class="bi ' + esc(w.icon || "bi-check-circle") + '"></i></span><div><h3>' + esc(w.title) + "</h3>" + (has(w.description) ? "<p>" + esc(w.description) + "</p>" : "") + "</div></div>";
      }).join("");
      PV.staggerChildren(byId("whyList"));
    }

    /* Facilities ------------------------------------------------------ */
    if (PV.hideIfEmpty("facilities", INFO.facilities)) {
      byId("facilitiesGrid").innerHTML = INFO.facilities.map(function (f) {
        return '<div class="facility-item"><i class="bi ' + esc(f.icon || "bi-check2-circle") + '"></i><div><h3>' + esc(f.title) + "</h3>" + (has(f.description) ? "<p>" + esc(f.description) + "</p>" : "") + "</div></div>";
      }).join("");
      PV.staggerChildren(byId("facilitiesGrid"), 50);
    }

    /* Patient care band ---------------------------------------------- */
    if (PV.hideIfEmpty("patientCare", INFO.patientCare)) {
      byId("careGrid").innerHTML = INFO.patientCare.map(function (c) {
        return '<div class="care-item"><i class="bi ' + esc(c.icon || "bi-heart") + '"></i><h3>' + esc(c.title) + "</h3>" + (has(c.description) ? "<p>" + esc(c.description) + "</p>" : "") + "</div>";
      }).join("");
      PV.staggerChildren(byId("careGrid"));
    }

    /* Gallery preview (first 5) --------------------------------------- */
    if (PV.hideIfEmpty("galleryPreview", INFO.gallery)) {
      var layout = ["is-wide is-tall", "", "", "", ""];
      byId("galleryPreviewGrid").innerHTML = INFO.gallery.slice(0, 5).map(function (g, i) {
        return '<a class="gallery-item ' + layout[i] + '" href="gallery.html">' +
          PV.img(g.image, g.title || "Hospital photo", 'loading="lazy"') +
          '<span class="gallery-cap">' + esc(g.title) + (has(g.category) ? "<small>" + esc(g.category) + "</small>" : "") + "</span>" +
        "</a>";
      }).join("");
      PV.staggerChildren(byId("galleryPreviewGrid"));
    }

    /* Patient reviews carousel ---------------------------------------- */
    var reviews = (INFO.testimonials || []).filter(function (t) { return t && has(t.text) && has(t.name); });
    if (PV.hideIfEmpty("testimonials", reviews)) initReviewCarousel(reviews);

    function initReviewCarousel(list) {
      var track = byId("reviewTrack"), viewport = byId("reviewViewport"), dots = byId("reviewDots");
      var prevBtn = byId("reviewPrev"), nextBtn = byId("reviewNext");
      if (!track || !viewport) return;

      /* Shuffle so a different set of reviews leads each visit */
      list = list.slice();
      for (var i = list.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = list[i]; list[i] = list[j]; list[j] = tmp; }

      function initials(name) { return String(name).split(/\s+/).filter(Boolean).slice(0, 2).map(function (p) { return p[0].toUpperCase(); }).join(""); }
      function stars(n) {
        n = Math.max(0, Math.min(5, parseInt(n, 10) || 5));
        var out = "";
        for (var s = 1; s <= 5; s++) out += '<i class="bi ' + (s <= n ? "bi-star-fill" : "bi-star") + '"></i>';
        return '<span class="review-stars" aria-label="' + n + ' out of 5 stars">' + out + "</span>";
      }
      track.innerHTML = list.map(function (t) {
        var meta = [t.context, t.place].filter(has).join(" · ");
        return '<article class="review-card">' +
          '<div class="review-top">' + stars(t.rating) + '<i class="bi bi-quote review-quote" aria-hidden="true"></i></div>' +
          '<p class="review-text">' + esc(t.text) + "</p>" +
          '<footer class="review-author"><span class="review-avatar" aria-hidden="true">' + esc(initials(t.name)) + "</span><span><strong>" + esc(t.name) + "</strong>" + (meta ? "<small>" + esc(meta) + "</small>" : "") + "</span></footer>" +
        "</article>";
      }).join("");

      var cards = Array.prototype.slice.call(track.children);
      var index = 0, timer = null, perView = 1, pages = 1, scrollTimer = null;
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      function computePerView() { var w = window.innerWidth; return w >= 992 ? 3 : (w >= 576 ? 2 : 1); }
      function renderDots() {
        if (!dots) return;
        dots.innerHTML = pages > 1 ? Array.apply(null, Array(pages)).map(function (_, p) {
          return "<button type=\"button\" role=\"tab\" class=\"review-dot" + (p === index ? " active" : "") + "\" data-page=\"" + p + "\" aria-label=\"Show review group " + (p + 1) + "\"" + (p === index ? " aria-selected=\"true\"" : "") + "></button>";
        }).join("") : "";
      }
      function markActive() {
        if (dots) Array.prototype.forEach.call(dots.children, function (d, i) { d.classList.toggle("active", i === index); if (i === index) d.setAttribute("aria-selected", "true"); else d.removeAttribute("aria-selected"); });
      }
      function layout() {
        perView = computePerView();
        pages = Math.max(1, Math.ceil(cards.length / perView));
        index = Math.min(index, pages - 1);
        renderDots();
        if (prevBtn) prevBtn.disabled = pages < 2;
        if (nextBtn) nextBtn.disabled = pages < 2;
        goTo(index, true);
      }
      /* Scroll the viewport so the first card of the requested page is at the left edge */
      function goTo(p, silent) {
        index = (p + pages) % pages;
        var target = cards[Math.min(index * perView, cards.length - 1)];
        var left = Math.min(target.offsetLeft - track.offsetLeft, track.scrollWidth - track.clientWidth);
        if (track.scrollTo) track.scrollTo({ left: left, behavior: reduceMotion || silent ? "auto" : "smooth" }); else track.scrollLeft = left;
        markActive();
        if (!silent) restart();
      }
      /* Keep the dots in sync when the user swipes or scrolls the track directly */
      track.addEventListener("scroll", function () {
        window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(function () {
          var nearest = 0, best = Infinity;
          cards.forEach(function (c, i) { var d = Math.abs((c.offsetLeft - track.offsetLeft) - track.scrollLeft); if (d < best) { best = d; nearest = i; } });
          var p = Math.min(Math.floor(nearest / perView), pages - 1);
          if (p !== index) { index = p; markActive(); }
        }, 80);
      }, { passive: true });

      function next() { goTo(index + 1); }
      function prev() { goTo(index - 1); }
      function start() { if (reduceMotion || pages < 2) return; stop(); timer = window.setInterval(function () { goTo(index + 1, true); }, 6000); }
      function stop() { if (timer) { window.clearInterval(timer); timer = null; } }
      function restart() { stop(); start(); }

      if (prevBtn) prevBtn.addEventListener("click", prev);
      if (nextBtn) nextBtn.addEventListener("click", next);
      if (dots) dots.addEventListener("click", function (e) { var d = e.target.closest(".review-dot"); if (d) goTo(parseInt(d.getAttribute("data-page"), 10)); });
      var carousel = byId("reviewCarousel");
      carousel.addEventListener("mouseenter", stop);
      carousel.addEventListener("mouseleave", start);
      carousel.addEventListener("focusin", stop);
      carousel.addEventListener("focusout", start);
      carousel.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") { e.preventDefault(); prev(); } else if (e.key === "ArrowRight") { e.preventDefault(); next(); } });
      track.addEventListener("touchstart", stop, { passive: true });
      track.addEventListener("touchend", function () { restart(); }, { passive: true });
      document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });

      var resizeTimer;
      window.addEventListener("resize", function () { window.clearTimeout(resizeTimer); resizeTimer = window.setTimeout(layout, 120); });
      layout();
      start();
    }

    /* Contact summary + map ------------------------------------------- */
    var contactList = byId("homeContactList");
    if (contactList) {
      var cards = "";
      var addr = PV.fullAddress();
      if (addr) cards += '<div class="contact-card"><span class="icon-tile"><i class="bi bi-geo-alt-fill"></i></span><div><h3>Address</h3><p>' + esc(addr) + "</p>" + (PV.mapsLink() ? '<a class="sub text-primary-pv" href="' + esc(PV.mapsLink()) + '" target="_blank" rel="noopener noreferrer">Get directions <i class="bi bi-arrow-up-right"></i></a>' : "") + "</div></div>";
      var phones = (contact.phone || []).filter(has);
      if (phones.length) cards += '<div class="contact-card"><span class="icon-tile"><i class="bi bi-telephone-fill"></i></span><div><h3>Phone</h3>' + phones.map(function (p) { return '<a href="' + esc(PV.telUrl(p)) + '">' + esc(p) + "</a>"; }).join("") + "</div></div>";
      if (has(contact.emergencyPhone)) cards += '<div class="contact-card"><span class="icon-tile"><i class="bi bi-plus-circle-fill"></i></span><div><h3>Emergency</h3><a href="' + esc(PV.telUrl(contact.emergencyPhone)) + '">' + esc(contact.emergencyPhone) + '</a><span class="sub">Available 24 hours</span></div></div>';
      if (has(contact.email)) cards += '<div class="contact-card"><span class="icon-tile"><i class="bi bi-envelope-fill"></i></span><div><h3>Email</h3><a href="' + esc(PV.mailUrl(contact.email)) + '">' + esc(contact.email) + "</a></div></div>";
      contactList.innerHTML = cards;
      if (!cards) byId("homeContact").classList.add("hidden");
    }
    var map = byId("homeMap");
    if (map) {
      var src = PV.mapEmbedUrl();
      if (src) map.innerHTML = '<iframe src="' + esc(src) + '" title="Map showing the location of ' + esc(hospital.name) + '" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>';
      else map.innerHTML = '<div class="map-placeholder"><div><i class="bi bi-map fs-1 d-block mb-2 text-primary-pv"></i>Add the hospital address or a Google Maps embed URL in <code>assets/data/information.js</code> to show the map.</div></div>';
    }
  });
})();
