/* =====================================================================
   contact.js – contact.html
   Contact cards, working hours, social links, Google Maps embed and a
   validated contact form. The form never sends e-mail. On submit it
   shows a success message and asks the visitor to call the hospital.
   ===================================================================== */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var PV = window.PV;
    if (!PV) return;
    var INFO = PV.info, esc = PV.esc, has = PV.has, byId = PV.byId;
    var contact = INFO.contact || {}, hospital = INFO.hospital || {};
    var formCfg = INFO.contactForm || {};

    /* ---------- Contact cards ----------------------------------------- */
    var list = byId("contactCards");
    if (list) {
      var cards = "";
      var addr = PV.fullAddress();
      if (addr) cards += '<div class="contact-card"><span class="icon-tile"><i class="bi bi-geo-alt-fill"></i></span><div><h3>Hospital address</h3><p>' + esc(addr) + "</p>" + (PV.mapsLink() ? '<a class="sub text-primary-pv" href="' + esc(PV.mapsLink()) + '" target="_blank" rel="noopener noreferrer">Get directions <i class="bi bi-arrow-up-right"></i></a>' : "") + "</div></div>";
      var phones = (contact.phone || []).filter(has);
      if (phones.length) cards += '<div class="contact-card"><span class="icon-tile"><i class="bi bi-phone-fill"></i></span><div><h3>Mobile</h3>' + phones.map(function (p) { return '<a href="' + esc(PV.telUrl(p)) + '">' + esc(p) + "</a>"; }).join("") + "</div></div>";
      if (has(contact.email)) cards += '<div class="contact-card"><span class="icon-tile"><i class="bi bi-envelope-fill"></i></span><div><h3>Email</h3><a href="' + esc(PV.mailUrl(contact.email)) + '">' + esc(contact.email) + "</a></div></div>";
      list.innerHTML = cards;
    }

    /* ---------- Working hours ------------------------------------------ */
    var hoursWrap = byId("hoursCard");
    var hours = (contact.workingHours || []).filter(function (h) { return h && has(h.time); });
    if (hoursWrap) {
      if (hours.length) byId("hoursTable").innerHTML = hours.map(function (h) { return "<tr><td>" + esc(h.days || "") + "</td><td>" + esc(h.time) + "</td></tr>"; }).join("");
      else hoursWrap.classList.add("hidden");
    }

    /* ---------- Social ------------------------------------------------- */
    var socialWrap = byId("socialCard");
    if (socialWrap) {
      var html = PV.socialLinks("social-row");
      if (html) byId("socialLinks").innerHTML = html; else socialWrap.classList.add("hidden");
    }

    /* ---------- Map ----------------------------------------------------- */
    var map = byId("contactMap");
    if (map) {
      var src = PV.mapEmbedUrl();
      if (src) map.innerHTML = '<iframe src="' + esc(src) + '" title="Map showing the location of ' + esc(hospital.name) + '" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>';
      else map.innerHTML = '<div class="map-placeholder"><div><i class="bi bi-map fs-1 d-block mb-2 text-primary-pv"></i>Add the hospital address or a Google Maps embed URL in <code>assets/data/information.js</code> to show the map.</div></div>';
    }

    /* ---------- Form ---------------------------------------------------- */
    var form = byId("contactForm");
    if (!form) return;
    var note = byId("formNote");
    var success = byId("formSuccess");
    var phone = PV.primaryPhone();
    if (note) {
      note.innerHTML = '<i class="bi bi-info-circle-fill"></i><span>This form does not send e-mail. For appointments and anything urgent, call ' +
        (has(phone) ? '<a href="' + esc(PV.telUrl(phone)) + '">' + esc(phone) + "</a>" : "the hospital") + ".</span>";
    }

    var fields = {
      name: { el: byId("fullName"), test: function (v) { return v.trim().length >= 2; } },
      phone: { el: byId("phoneNumber"), test: function (v) { var d = PV.digits(v); return d.length >= 10 && d.length <= 15; } },
      email: { el: byId("email"), test: function (v) { return v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
      subject: { el: byId("subject"), test: function (v) { return v.trim().length >= 3; } },
      message: { el: byId("message"), test: function (v) { return v.trim().length >= 10; } }
    };

    function validateField(key) {
      var f = fields[key];
      if (!f.el) return true;
      var ok = f.test(f.el.value);
      f.el.classList.toggle("is-invalid", !ok);
      f.el.classList.toggle("is-valid", ok && f.el.value.trim() !== "");
      return ok;
    }
    Object.keys(fields).forEach(function (key) {
      if (!fields[key].el) return;
      fields[key].el.addEventListener("blur", function () { validateField(key); });
      fields[key].el.addEventListener("input", function () { if (fields[key].el.classList.contains("is-invalid")) validateField(key); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var allOk = Object.keys(fields).map(validateField).every(Boolean);
      if (!allOk) {
        var firstBad = form.querySelector(".is-invalid");
        if (firstBad) firstBad.focus();
        return;
      }
      var text = formCfg.demoSuccessMessage || "Thank you. This form does not send messages.";
      if (has(phone)) text += " Please call " + phone + ".";
      showSuccess(text);
    });

    function showSuccess(text) {
      if (!success) return;
      success.innerHTML = '<div class="d-flex gap-3 align-items-start"><i class="bi bi-check-circle-fill fs-4 text-primary-pv"></i><div><strong class="d-block mb-1">Thank you</strong>' + esc(text) + "</div></div>";
      success.classList.add("is-visible");
      form.reset();
      Object.keys(fields).forEach(function (key) { if (fields[key].el) fields[key].el.classList.remove("is-valid", "is-invalid"); });
      success.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
})();
