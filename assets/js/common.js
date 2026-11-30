/* =====================================================================
   common.js – shared behaviour for every page
   - Reads window.HOSPITAL_INFO (assets/data/information.js)
   - Renders header, footer, floating WhatsApp button and mobile bar
   - Builds WhatsApp / tel / mail links
   - Active navigation, sticky header, scroll reveal, image fallbacks
   - Exposes window.PV with helpers used by page scripts
   ===================================================================== */
(function () {
  "use strict";

  var INFO = window.HOSPITAL_INFO || {};
  var hospital = INFO.hospital || {};
  var contact = INFO.contact || {};
  var social = INFO.socialMedia || {};
  var appointment = INFO.appointment || {};
  var PLACEHOLDER_IMG = "assets/images/placeholder.svg";

  /* ---------- helpers ------------------------------------------------ */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function has(value) {
    if (Array.isArray(value)) return value.length > 0;
    return value !== undefined && value !== null && String(value).trim() !== "";
  }
  function digits(value) { return String(value || "").replace(/\D/g, ""); }
  function isValidWhatsApp(number) { var d = digits(number); return d.length >= 10 && d.length <= 15; }
  function telUrl(number) { return "tel:" + String(number || "").replace(/[^\d+]/g, ""); }
  function mailUrl(email) { return "mailto:" + String(email || "").trim(); }
  function primaryPhone() { return Array.isArray(contact.phone) && contact.phone.length ? contact.phone[0] : ""; }
  function whatsappUrl(message) {
    if (!isValidWhatsApp(contact.whatsapp)) return "";
    var text = message || appointment.whatsappMessage || ("Hello " + (hospital.name || "") + ", I would like to book an appointment.");
    return "https://wa.me/" + digits(contact.whatsapp) + "?text=" + encodeURIComponent(text);
  }
  function doctorMessage(doctorName) {
    var template = appointment.doctorMessage || "Hello, I would like to book an appointment with {doctor}.";
    return template.replace("{doctor}", doctorName || "a doctor");
  }
  function doctorWhatsappUrl(doctorName) { return whatsappUrl(doctorMessage(doctorName)); }
  /* Fallback destination when WhatsApp is not configured */
  function appointmentHref(message) { return whatsappUrl(message) || (has(primaryPhone()) ? telUrl(primaryPhone()) : "contact.html"); }
  function appointmentAttrs(message) {
    var wa = whatsappUrl(message);
    return 'href="' + esc(appointmentHref(message)) + '"' + (wa ? ' target="_blank" rel="noopener noreferrer"' : "");
  }
  function fullAddress(separator) {
    var a = contact.address || {};
    return [a.street, a.area, a.city, a.district, a.state, a.pincode, a.country].filter(has).join(separator || ", ");
  }
  function mapQuery() { return has(contact.mapQuery) ? contact.mapQuery : fullAddress(); }
  function mapsLink() {
    if (has(contact.mapsLink)) return contact.mapsLink;
    var q = mapQuery();
    return q ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q) : "";
  }
  function mapEmbedUrl() {
    if (has(contact.mapEmbedUrl)) return contact.mapEmbedUrl;
    var q = mapQuery();
    return q ? "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&t=&z=15&ie=UTF8&iwloc=&output=embed" : "";
  }
  function img(src, alt, extraAttrs) {
    return '<img src="' + esc(src || PLACEHOLDER_IMG) + '" alt="' + esc(alt || "") + '" ' + (extraAttrs || "") + ">";
  }
  function currentPage() {
    var file = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    return file === "" ? "index.html" : file;
  }
  function byId(id) { return document.getElementById(id); }
  function hideIfEmpty(sectionId, list) {
    var el = byId(sectionId);
    if (el && !has(list)) el.classList.add("hidden");
    return has(list);
  }

  var SOCIAL_ICONS = {
    facebook: { icon: "bi-facebook", label: "Facebook" },
    instagram: { icon: "bi-instagram", label: "Instagram" },
    youtube: { icon: "bi-youtube", label: "YouTube" },
    linkedin: { icon: "bi-linkedin", label: "LinkedIn" },
    twitter: { icon: "bi-twitter-x", label: "X (Twitter)" }
  };
  function socialLinks(className) {
    var html = "";
    Object.keys(SOCIAL_ICONS).forEach(function (key) {
      var url = social[key];
      if (!has(url)) return;
      var meta = SOCIAL_ICONS[key];
      html += '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(hospital.name + " on " + meta.label) + '" title="' + esc(meta.label) + '"><i class="bi ' + meta.icon + '"></i></a>';
    });
    return html ? '<div class="' + (className || "social-row") + '">' + html + "</div>" : "";
  }

  var NAV = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "doctors.html", label: "Doctors" },
    { href: "gallery.html", label: "Gallery" },
    { href: "contact.html", label: "Contact" }
  ];

  /* ---------- doctor card (shared by home + doctors pages) ---------- */
  function doctorCard(doc, options) {
    options = options || {};
    var meta = "";
    if (has(doc.experience)) meta += '<li><i class="bi bi-award"></i><span>' + esc(doc.experience) + "</span></li>";
    if (has(doc.availability)) meta += '<li><i class="bi bi-clock"></i><span>' + esc(doc.availability) + "</span></li>";
    var hasDetails = has(doc.description) || has(doc.availability) || has(doc.experience);
    return (
      '<article class="doctor-card" data-doctor-id="' + esc(doc.id) + '">' +
        '<div class="doctor-photo">' +
          img(doc.image, "Photograph of " + (doc.name || "doctor"), 'loading="lazy" width="800" height="880"') +
          (has(doc.speciality) ? '<span class="doctor-spec">' + esc(doc.speciality) + "</span>" : "") +
        "</div>" +
        '<div class="doctor-body">' +
          "<h3>" + esc(doc.name) + "</h3>" +
          (has(doc.qualification) ? '<div class="doctor-qual">' + esc(doc.qualification) + "</div>" : "") +
          (has(doc.designation) ? '<div class="doctor-desig">' + esc(doc.designation) + "</div>" : "") +
          (meta ? '<ul class="doctor-meta">' + meta + "</ul>" : "") +
          (has(doc.description) && !options.compact ? '<p class="doctor-desc">' + esc(doc.description) + "</p>" : "") +
          '<div class="doctor-actions">' +
            '<a class="btn btn-pv btn-sm" ' + appointmentAttrs(doctorMessage(doc.name)) + '><i class="bi bi-whatsapp"></i> Book</a>' +
            (hasDetails && options.details !== false ? '<button type="button" class="btn btn-pv-outline btn-sm" data-doctor-details="' + esc(doc.id) + '">View details</button>' : "") +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  /* ---------- doctor details modal (shared) --------------------------- */
  function ensureDoctorModal() {
    var el = byId("doctorModal");
    if (el) return el;
    document.body.insertAdjacentHTML("beforeend",
      '<div class="modal fade" id="doctorModal" tabindex="-1" aria-labelledby="doctorModalTitle" aria-hidden="true">' +
        '<div class="modal-dialog modal-lg modal-dialog-centered"><div class="modal-content position-relative">' +
          '<button type="button" class="btn btn-pv-white btn-icon btn-close-modal" data-bs-dismiss="modal" aria-label="Close"><i class="bi bi-x-lg"></i></button>' +
          '<div class="modal-doctor" id="doctorModalBody"></div>' +
        "</div></div>" +
      "</div>");
    return byId("doctorModal");
  }
  function openDoctorModal(id) {
    var doc = (INFO.doctors || []).filter(function (d) { return String(d.id) === String(id); })[0];
    if (!doc) return;
    var el = ensureDoctorModal();
    var facts = "";
    if (has(doc.speciality)) facts += '<li><i class="bi bi-heart-pulse"></i><span><strong>Speciality:</strong> ' + esc(doc.speciality) + "</span></li>";
    if (has(doc.designation)) facts += '<li><i class="bi bi-person-badge"></i><span><strong>Designation:</strong> ' + esc(doc.designation) + "</span></li>";
    if (has(doc.experience)) facts += '<li><i class="bi bi-award"></i><span><strong>Experience:</strong> ' + esc(doc.experience) + "</span></li>";
    if (has(doc.availability)) facts += '<li><i class="bi bi-clock"></i><span><strong>Consultation:</strong> ' + esc(doc.availability) + "</span></li>";
    byId("doctorModalBody").innerHTML =
      '<div class="modal-doctor-photo">' + img(doc.image, "Photograph of " + doc.name) + "</div>" +
      '<div class="modal-doctor-body">' +
        (has(doc.speciality) ? '<span class="badge-pv mb-3"><i class="bi bi-plus-circle"></i>' + esc(doc.speciality) + "</span>" : "") +
        '<h3 class="mb-1" id="doctorModalTitle">' + esc(doc.name) + "</h3>" +
        (has(doc.qualification) ? '<div class="doctor-qual mb-3">' + esc(doc.qualification) + "</div>" : "") +
        (facts ? '<ul class="doctor-meta mb-3">' + facts + "</ul>" : "") +
        (has(doc.description) ? '<p class="text-muted">' + esc(doc.description) + "</p>" : "") +
        '<div class="d-flex flex-wrap gap-2 mt-4">' +
          '<a class="btn btn-pv" ' + appointmentAttrs(doctorMessage(doc.name)) + '><i class="bi bi-whatsapp"></i> ' + esc(appointment.buttonText || "Book appointment") + "</a>" +
          (has(primaryPhone()) ? '<a class="btn btn-pv-outline" href="' + esc(telUrl(primaryPhone())) + '"><i class="bi bi-telephone"></i> Call hospital</a>' : "") +
        "</div>" +
      "</div>";
    if (window.bootstrap && window.bootstrap.Modal) window.bootstrap.Modal.getOrCreateInstance(el).show();
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-doctor-details]");
    if (btn) openDoctorModal(btn.getAttribute("data-doctor-details"));
  });

  /* ---------- header ------------------------------------------------- */
  function renderHeader() {
    var mount = byId("site-header");
    if (!mount) return;
    var page = currentPage();
    var phone = primaryPhone();
    var links = NAV.map(function (n) {
      var active = n.href === page;
      return '<li class="nav-item"><a class="nav-link' + (active ? " active" : "") + '" href="' + n.href + '"' + (active ? ' aria-current="page"' : "") + ">" + n.label + "</a></li>";
    }).join("");
    mount.innerHTML =
      '<nav class="navbar navbar-expand-lg" aria-label="Main navigation"><div class="container">' +
        '<a class="brand navbar-brand p-0" href="index.html" aria-label="' + esc(hospital.name) + ' home">' +
          img(hospital.logo, hospital.name + " logo", 'width="160" height="48" data-logo') +
          '<span class="brand-name">' + esc(hospital.name) + (has(hospital.tagline) ? "<small>" + esc(hospital.tagline) + "</small>" : "") + "</span>" +
        "</a>" +
        '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><i class="bi bi-list"></i></button>' +
        '<div class="collapse navbar-collapse" id="mainNav">' +
          '<ul class="navbar-nav nav-main ms-auto align-items-lg-center">' + links + "</ul>" +
          '<div class="header-actions">' +
            (has(phone) ? '<a class="header-phone" href="' + esc(telUrl(phone)) + '"><span class="ph-ic"><i class="bi bi-telephone-fill"></i></span><span><small>Call us</small>' + esc(phone) + "</span></a>" : "") +
            '<a class="btn btn-pv" ' + appointmentAttrs() + '><i class="bi bi-calendar2-check"></i> ' + esc(appointment.buttonText || "Book appointment") + "</a>" +
          "</div>" +
        "</div>" +
      "</div></nav>";

    var onScroll = function () { mount.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- footer ------------------------------------------------- */
  function renderFooter() {
    var mount = byId("site-footer");
    if (!mount) return;
    var specs = (INFO.specialities || []).slice(0, 6).map(function (s) {
      return '<li><a href="doctors.html?speciality=' + encodeURIComponent(s.name) + '"><i class="bi bi-chevron-right small"></i>' + esc(s.name) + "</a></li>";
    }).join("");
    var quick = NAV.map(function (n) { return '<li><a href="' + n.href + '"><i class="bi bi-chevron-right small"></i>' + n.label + "</a></li>"; }).join("");
    var contactItems = "";
    var addr = fullAddress();
    if (addr) contactItems += '<li><i class="bi bi-geo-alt-fill"></i><span>' + esc(addr) + "</span></li>";
    (contact.phone || []).filter(has).forEach(function (p) { contactItems += '<li><i class="bi bi-telephone-fill"></i><a href="' + esc(telUrl(p)) + '">' + esc(p) + "</a></li>"; });
    if (has(contact.emergencyPhone)) contactItems += '<li><i class="bi bi-plus-circle-fill"></i><a href="' + esc(telUrl(contact.emergencyPhone)) + '">Emergency: ' + esc(contact.emergencyPhone) + "</a></li>";
    if (has(contact.email)) contactItems += '<li><i class="bi bi-envelope-fill"></i><a href="' + esc(mailUrl(contact.email)) + '">' + esc(contact.email) + "</a></li>";
    var hours = (contact.workingHours || [])[0];
    if (hours && has(hours.time)) contactItems += '<li><i class="bi bi-clock-fill"></i><span>' + esc(hours.days ? hours.days + ": " : "") + esc(hours.time) + "</span></li>";

    mount.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          "<div>" +
            '<a class="brand" href="index.html">' + img(hospital.logo, hospital.name + " logo", 'width="150" height="44"') + '<span class="brand-name">' + esc(hospital.name) + "</span></a>" +
            (has(hospital.description) ? '<p class="mt-3 mb-0">' + esc(hospital.description) + "</p>" : "") +
            socialLinks("footer-social") +
          "</div>" +
          "<div><h4>Quick links</h4><ul class=\"footer-links\">" + quick + "</ul></div>" +
          (specs ? "<div><h4>Specialities</h4><ul class=\"footer-links\">" + specs + "</ul></div>" : "<div></div>") +
          "<div><h4>Contact</h4><ul class=\"footer-contact\">" + contactItems + "</ul>" +
            '<a class="btn btn-pv btn-sm mt-3" ' + appointmentAttrs() + '><i class="bi bi-whatsapp"></i> ' + esc(appointment.buttonText || "Book appointment") + "</a>" +
          "</div>" +
        "</div>" +
        '<div class="footer-bottom">' +
          "<span>&copy; " + new Date().getFullYear() + " " + esc(hospital.name) + ". All rights reserved.</span>" +
          (has(social.instagram) ? '<a href="' + esc(social.instagram) + '" target="_blank" rel="noopener noreferrer"><i class="bi bi-instagram me-1"></i>Follow us on Instagram</a>' : "") +
        "</div>" +
      "</div>";
  }

  /* ---------- floating WhatsApp + mobile bar ------------------------- */
  function renderFloatingActions() {
    var wa = whatsappUrl();
    var phone = primaryPhone();
    var html = "";
    if (wa) html += '<a class="wa-float" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><i class="bi bi-whatsapp"></i></a>';
    if (wa || has(phone)) {
      html += '<div class="mobile-bar" role="navigation" aria-label="Quick actions">' +
        (has(phone) ? '<a class="btn btn-pv-outline" href="' + esc(telUrl(phone)) + '"><i class="bi bi-telephone-fill"></i> Call</a>' : "") +
        (wa ? '<a class="btn btn-pv" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer"><i class="bi bi-whatsapp"></i> ' + esc(appointment.buttonText || "Book appointment") + "</a>" : "") +
        "</div>";
    }
    if (html) document.body.insertAdjacentHTML("beforeend", html);
  }

  /* ---------- generic data binding ----------------------------------- */
  /* Elements with data-bind="hospital.name" get their text filled in.
     Elements with data-bind-attr="src:hospital.heroImage" get attributes. */
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, INFO);
  }
  function bindData(root) {
    root = root || document;
    root.querySelectorAll("[data-bind]").forEach(function (el) {
      var val = get(el.getAttribute("data-bind"));
      if (has(val)) el.textContent = val; else if (el.hasAttribute("data-bind-hide")) el.classList.add("hidden");
    });
    root.querySelectorAll("[data-bind-attr]").forEach(function (el) {
      el.getAttribute("data-bind-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var val = get(parts[1].trim());
        if (has(val)) { delete el.dataset.fallbackApplied; el.setAttribute(parts[0].trim(), val); }
        else if (parts[0].trim() === "src") el.setAttribute("src", PLACEHOLDER_IMG);
      });
    });
    root.querySelectorAll("[data-appointment]").forEach(function (el) {
      var msg = el.getAttribute("data-appointment");
      var wa = whatsappUrl(msg || undefined);
      el.setAttribute("href", appointmentHref(msg || undefined));
      if (wa) { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener noreferrer"); }
    });
    root.querySelectorAll("[data-tel]").forEach(function (el) {
      var key = el.getAttribute("data-tel");
      var number = key === "emergency" ? contact.emergencyPhone : primaryPhone();
      if (has(number)) el.setAttribute("href", telUrl(number)); else el.classList.add("hidden");
    });
    root.querySelectorAll("[data-social]").forEach(function (el) { el.innerHTML = socialLinks(el.getAttribute("data-social") || "social-row"); });
  }

  /* ---------- SEO / favicon ------------------------------------------ */
  function applyMeta() {
    if (has(hospital.favicon || hospital.logo)) {
      var link = document.querySelector("link[rel~='icon']") || document.createElement("link");
      link.rel = "icon";
      link.href = hospital.favicon || hospital.logo;
      document.head.appendChild(link);
    }
    var og = document.querySelector("meta[property='og:site_name']");
    if (og) og.setAttribute("content", hospital.name || "");
  }

  /* ---------- image fallback ----------------------------------------- */
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (!t || t.tagName !== "IMG" || t.dataset.fallbackApplied) return;
    t.dataset.fallbackApplied = "1";
    if (t.hasAttribute("data-logo")) { t.style.display = "none"; return; }
    t.src = PLACEHOLDER_IMG;
  }, true);

  /* ---------- scroll reveal ------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }
  /* Stagger children of a container: adds data-reveal with incremental delay */
  function staggerChildren(container, step) {
    if (!container) return;
    Array.prototype.forEach.call(container.children, function (child, i) {
      child.setAttribute("data-reveal", "");
      child.style.setProperty("--reveal-delay", Math.min(i * (step || 70), 420) + "ms");
    });
  }

  /* ---------- public API --------------------------------------------- */
  window.PV = {
    info: INFO, esc: esc, has: has, digits: digits, img: img, byId: byId,
    isValidWhatsApp: isValidWhatsApp, whatsappUrl: whatsappUrl, doctorWhatsappUrl: doctorWhatsappUrl,
    appointmentHref: appointmentHref, appointmentAttrs: appointmentAttrs,
    telUrl: telUrl, mailUrl: mailUrl, primaryPhone: primaryPhone,
    fullAddress: fullAddress, mapsLink: mapsLink, mapEmbedUrl: mapEmbedUrl,
    socialLinks: socialLinks, doctorCard: doctorCard, openDoctorModal: openDoctorModal, hideIfEmpty: hideIfEmpty,
    bindData: bindData, initReveal: initReveal, staggerChildren: staggerChildren,
    placeholder: PLACEHOLDER_IMG
  };

  /* ---------- boot ----------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    applyMeta();
    renderHeader();
    renderFooter();
    renderFloatingActions();
    bindData(document);
    /* Page scripts run their own render in DOMContentLoaded too; defer reveal
       until they have finished so dynamically inserted nodes are observed. */
    window.setTimeout(initReveal, 0);
  });
})();
