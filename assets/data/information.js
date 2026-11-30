/* =====================================================================
   PUVVADA HOSPITALS – CENTRAL INFORMATION FILE
   =====================================================================
   This is the ONLY file you need to edit to change hospital content.
   Every page (header, footer, home, about, doctors, gallery, contact)
   reads from window.HOSPITAL_INFO. Nothing below is hard-coded elsewhere.

   >>> SAMPLE PLACEHOLDER DATA <<<
   All names, numbers, addresses, specialities, doctors and descriptions
   below are placeholders so you can preview the layout. Replace every
   value with the hospital's real information before going live.
   Nothing here should be treated as fact about the real hospital.

   Tips
   - Leave a value as "" (empty) or [] (empty list) to hide it. The site
     hides empty sections, empty social icons and empty doctor fields.
   - Image paths are relative to the website root (where index.html is).
   - Phone numbers for WhatsApp must be digits only with country code,
     for example "919876543210" (no +, spaces or dashes).
   ===================================================================== */

window.HOSPITAL_INFO = {

  /* ---------------------------------------------------------------
     Hospital identity
     --------------------------------------------------------------- */
  hospital: {
    name: "Puvvada Hospitals",
    shortName: "Puvvada",
    tagline: "Care you can trust, close to home",
    description:
      "Puvvada Hospitals brings together experienced doctors, modern facilities and attentive nursing care under one roof, so your family receives the right treatment at the right time.",
    welcomeMessage: "Welcome to Puvvada Hospitals",
    // logo.png is the transparent version of logo.jpg (background removed).
    logo: "assets/images/logo.png",
    favicon: "assets/images/logo.png",
    heroImage: "assets/images/banners/hero-hospital-building.jpg",
    aboutImage: "assets/images/hospital/about-hospital-corridor.jpg",
    whyChooseImage: "assets/images/hospital/why-choose-icu-beds.jpg",
    infrastructureImage: "assets/images/hospital/infrastructure-operation-theatre.jpg",
    ctaImage: "assets/images/hospital/cta-hospital-name-board.jpg",
    establishedYear: "",            // e.g. "1998" (leave "" to hide)
    highlightBadge: "24 x 7 emergency care"  // short text shown in hero
  },

  /* ---------------------------------------------------------------
     Contact details
     --------------------------------------------------------------- */
  contact: {
    phone: ["08647 225464"],                         // first number is the primary one
    emergencyPhone: "+91 00000 00002",
    whatsapp: "910000000000",                        // digits only, with country code
    email: "hospitalpuvvada@gmail.com",
    // Address taken from public directory listings – please verify it.
    address: {
      street: "Palanadu Road",
      area: "",
      city: "Narasaraopet",
      district: "Guntur District",
      state: "Andhra Pradesh",
      pincode: "522601",
      country: "India"
    },
    workingHours: [
      { days: "Monday - Saturday", time: "9:00 AM - 8:00 PM" },
      { days: "Sunday", time: "9:00 AM - 1:00 PM" },
      { days: "Emergency", time: "24 hours, every day" }
    ],
    // Paste the "src" from Google Maps > Share > Embed a map.
    // If left empty the site builds a map from mapQuery (or the address above).
    mapEmbedUrl: "",
    // Search text used for the automatic map. Keep it specific.
    mapQuery: "Puvvada Hospital, Palanadu Road, Narasaraopet, Andhra Pradesh 522601",
    // Direct link opened by "Get directions" buttons (optional).
    mapsLink: ""
  },

  /* ---------------------------------------------------------------
     Social media (empty links are hidden automatically)
     --------------------------------------------------------------- */
  socialMedia: {
    facebook: "https://www.facebook.com/share/1DrLzUqNoX/",
    instagram: "https://www.instagram.com/puvvadahospitals?srtk=bzE2a2hiYzRvc2J3",
    youtube: "",
    linkedin: "",
    twitter: ""
  },

  /* ---------------------------------------------------------------
     Appointment / WhatsApp settings
     --------------------------------------------------------------- */
  appointment: {
    buttonText: "Book appointment",
    whatsappMessage: "Hello Puvvada Hospitals, I would like to book an appointment.",
    doctorMessage: "Hello Puvvada Hospitals, I would like to book an appointment with {doctor}."
  },

  /* ---------------------------------------------------------------
     Contact form behaviour
     mode: "whatsapp" opens WhatsApp with the typed message.
     mode: "demo"     shows a success message only (nothing is sent).
     --------------------------------------------------------------- */
  contactForm: {
    mode: "whatsapp",
    demoSuccessMessage:
      "Thank you. This website does not send messages automatically. Please call us or use WhatsApp to reach the hospital directly."
  },

  /* ---------------------------------------------------------------
     About page content
     --------------------------------------------------------------- */
  about: {
    introduction:
      "Puvvada Hospitals is a community hospital focused on safe, affordable and compassionate healthcare. Our doctors, nurses and support staff work as one team so that every patient feels looked after from the moment they walk in.",
    history: "",   // Optional extra paragraph under "Who we are" (leave "" to hide)
    // Founders section on the About page (set image to "" to hide the section)
    founders: {
      heading: "Founded by a doctor couple, 35+ years ago",
      names: "Dr. Puvvada Suryanarayana & Dr. Puvvada Sai Lakshmi",
      roles: "General Surgeon and Gynaecologist",
      yearsBadge: "35+",
      yearsLabel: "years of service",
      image: "assets/images/hospital/founders.jpg",
      description: [
        "Puvvada Hospitals was established more than 35 years ago by Dr. Puvvada Suryanarayana, a general surgeon, and his wife Dr. Puvvada Sai Lakshmi, a gynaecologist. What began as a husband-and-wife practice has grown into a hospital that families in and around Narasaraopet return to generation after generation.",
        "Both founders continue to consult at the hospital today, and the values they started with, honest advice, careful treatment and respect for every patient, still guide the whole team."
      ]
    },
    vision:
      "To be the most trusted hospital in the region, known for clinical excellence and genuine care.",
    mission:
      "To deliver quality healthcare with honesty, empathy and modern medical practice, accessible to every family.",
    values: [
      { icon: "bi-heart-pulse", title: "Compassion", description: "We treat every patient the way we would want our own family to be treated." },
      { icon: "bi-shield-check", title: "Safety", description: "Clear protocols and careful monitoring at every step of treatment." },
      { icon: "bi-people", title: "Respect", description: "Honest conversations and dignity for every patient and family member." },
      { icon: "bi-lightbulb", title: "Continuous learning", description: "Our teams keep updating their skills and equipment to serve you better." }
    ],
    infrastructure: [
      { icon: "bi-hospital", title: "Patient wards", description: "Clean, well-ventilated general and private rooms." },
      { icon: "bi-activity", title: "Intensive care", description: "Monitored beds for patients who need round-the-clock attention." },
      { icon: "bi-scissors", title: "Operation theatre", description: "Equipped for routine and emergency surgical procedures." },
      { icon: "bi-clipboard2-pulse", title: "Diagnostics", description: "Laboratory and imaging services available on site." }
    ],
    patientCareCommitment:
      "From the first consultation to follow-up visits, we explain every step in simple language, keep waiting times short and make sure someone is always available to answer your questions."
  },

  /* ---------------------------------------------------------------
     Specialities (icon names are Bootstrap Icons, e.g. "bi-heart-pulse")
     --------------------------------------------------------------- */
  specialities: [
    { id: "general-medicine", name: "General Medicine", icon: "bi-clipboard2-pulse", description: "Diagnosis and treatment of everyday illnesses and long-term conditions." },
    { id: "paediatrics", name: "Paediatrics", icon: "bi-emoji-smile", description: "Gentle, specialised care for newborns, children and adolescents." },
    { id: "orthopaedics", name: "Orthopaedics", icon: "bi-person-walking", description: "Bone, joint and spine care, from fractures to physiotherapy." },
    { id: "gynaecology", name: "Gynaecology & Obstetrics", icon: "bi-gender-female", description: "Women's health, pregnancy care and safe deliveries." },
    { id: "general-surgery", name: "General Surgery", icon: "bi-scissors", description: "Planned and emergency surgical procedures with careful aftercare." },
    { id: "emergency", name: "Emergency Care", icon: "bi-lightning-charge", description: "Round-the-clock emergency response for accidents and acute illness." },
    { id: "anaesthesiology", name: "Anaesthesiology & Critical Care", icon: "bi-lungs", description: "Anaesthesia for surgery and monitored critical care for seriously ill patients." },
    { id: "ophthalmology", name: "Ophthalmology", icon: "bi-eye", description: "Eye check-ups, vision testing and treatment of eye conditions." },
    { id: "dialysis", name: "Dialysis", icon: "bi-droplet-half", description: "Haemodialysis for patients with kidney disease, in a dedicated dialysis unit." }
  ],

  /* ---------------------------------------------------------------
     Doctors – add, edit or remove entries freely.
     New doctors appear automatically on the Doctors page.
     "featured: true" shows the doctor on the home page.
     Empty fields are hidden on the card.
     --------------------------------------------------------------- */
  doctors: [
    // Photos are cropped (800x880) from the originals you supplied.
    // doctor-3.jpg and doctor-4.jpg are kept in assets/images/doctors for two
    // doctors to be added later.
    {
      id: 1,
      name: "Dr. Puvvada Sai Lakshmi",
      qualification: "MBBS, DGO",
      speciality: "Gynaecology & Obstetrics",
      experience: "",
      designation: "Gynaecologist",
      image: "assets/images/doctors/dr-puvvada-sai-lakshmi.jpg",
      description: "Specialist in pregnancy and childbirth, uterine diseases and fertility treatment.",
      availability: "",
      featured: true
    },
    {
      id: 2,
      name: "Dr. Puvvada Suryanarayana",
      qualification: "M.S. (Master of Surgery)",
      speciality: "General Surgery",
      experience: "",
      designation: "General Surgeon",
      image: "assets/images/doctors/dr-puvvada-suryanarayana.jpg",
      description: "Specialist in surgical treatments.",
      availability: "",
      featured: true
    },
    {
      id: 3,
      name: "Dr. Anusha Singareddy",
      qualification: "MBBS, MD (Anaesthesiology), FICCM",
      speciality: "Anaesthesiology & Critical Care",
      experience: "",
      designation: "Consultant Anaesthesiologist",
      image: "assets/images/doctors/dr-anusha-singareddy.jpg",
      description: "Consultant Anaesthesiologist and Critical Care Physician.",
      availability: "",
      featured: true
    },
    {
      id: 4,
      name: "Dr. Puvvada Sri Harsha",
      qualification: "MBBS, MS",
      speciality: "General Surgery",
      experience: "",
      designation: "General Surgeon",
      image: "assets/images/doctors/dr-puvvada-sri-harsha.jpg",
      description: "",
      availability: "",
      featured: false
    }
  ],

  /* ---------------------------------------------------------------
     Why choose us (home page)
     --------------------------------------------------------------- */
  whyChooseUs: [
    { icon: "bi-people-fill", title: "Experienced doctors", description: "Consultants across key specialities, available for in-person consultation." },
    { icon: "bi-clock-history", title: "Emergency care, any hour", description: "Our emergency desk and ambulance support are available round the clock." },
    { icon: "bi-cash-coin", title: "Transparent billing", description: "Clear estimates before treatment and itemised bills afterwards." },
    { icon: "bi-chat-heart", title: "Family-first approach", description: "We keep families informed and involved at every stage of care." }
  ],

  /* ---------------------------------------------------------------
     Facilities
     --------------------------------------------------------------- */
  facilities: [
    { icon: "bi-shield-plus", title: "Health insurance", description: "Treatment under health insurance policies." },
    { icon: "bi-credit-card-2-front", title: "Cashless treatment", description: "Cashless facility for insured patients." },
    { icon: "bi-heart-pulse", title: "Aarogyasri", description: "Treatment available under the Aarogyasri scheme." },
    { icon: "bi-truck-front", title: "Ambulance service", description: "Emergency transport with trained staff." },
    { icon: "bi-capsule", title: "In-house pharmacy", description: "Medicines available on the premises." },
    { icon: "bi-droplet", title: "Laboratory", description: "Routine blood and pathology tests." },
    { icon: "bi-radioactive", title: "X-ray & imaging", description: "Diagnostic imaging on site." },
    { icon: "bi-lungs", title: "ICU", description: "Monitored critical care beds." },
    { icon: "bi-door-open", title: "Private rooms", description: "Comfortable rooms for patients and attendants." },
    { icon: "bi-p-circle", title: "Parking", description: "Vehicle parking for visitors." },
    { icon: "bi-wifi", title: "Free Wi-Fi", description: "Wi-Fi in waiting areas." }
  ],

  /* ---------------------------------------------------------------
     Patient care highlights (home page band)
     --------------------------------------------------------------- */
  patientCare: [
    { icon: "bi-calendar2-check", title: "Easy appointments", description: "Book on WhatsApp or by phone in under a minute." },
    { icon: "bi-hourglass-split", title: "Short waiting times", description: "Organised consultation slots to respect your time." },
    { icon: "bi-journal-medical", title: "Clear follow-ups", description: "Written instructions and reminders after every visit." },
    { icon: "bi-translate", title: "Local language support", description: "Staff who speak your language and explain things simply." }
  ],

  /* ---------------------------------------------------------------
     Gallery – categories drive the filter buttons automatically.
     Suggested categories: Hospital Building, Reception, Patient Rooms,
     Hospital Facilities, Medical Equipment, Doctors and Staff,
     Hospital Events.
     --------------------------------------------------------------- */
  // Real hospital photos (cropped and enhanced). Order matters: the first
  // photos are also used for the previews on the Home and About pages.
  gallery: [
    { id: 1, title: "Hospital building", category: "Hospital Building", image: "assets/images/gallery/hospital-building-front.jpg" },
    { id: 2, title: "Hospital name board", category: "Hospital Building", image: "assets/images/gallery/hospital-name-board.jpg" },
    { id: 3, title: "ICU beds", category: "ICU & Critical Care", image: "assets/images/gallery/icu-beds.jpg" },
    { id: 4, title: "Hospital corridor", category: "Facilities", image: "assets/images/gallery/hospital-corridor.jpg" },
    { id: 5, title: "Operation theatre", category: "Operation Theatre", image: "assets/images/gallery/operation-theatre.jpg" },
    { id: 6, title: "Laboratory", category: "Facilities", image: "assets/images/gallery/laboratory.jpg" },
    { id: 7, title: "Dialysis unit", category: "Facilities", image: "assets/images/gallery/dialysis-unit.jpg" },
    { id: 8, title: "ICU ward", category: "ICU & Critical Care", image: "assets/images/gallery/icu-ward.jpg" },
    { id: 9, title: "Operation table", category: "Operation Theatre", image: "assets/images/gallery/operation-table.jpg" },
    { id: 10, title: "Hospital building, front view", category: "Hospital Building", image: "assets/images/gallery/hospital-building-low-angle.jpg" },
    { id: 11, title: "Patient room", category: "Patient Rooms", image: "assets/images/gallery/patient-room.jpg" },
    { id: 12, title: "ICU bed with patient monitor", category: "ICU & Critical Care", image: "assets/images/gallery/icu-bed-with-monitor.jpg" },
    { id: 13, title: "Vaidya Seva help desk", category: "Facilities", image: "assets/images/gallery/vaidya-seva-help-desk.jpg" },
    { id: 14, title: "OT complex entrance", category: "Operation Theatre", image: "assets/images/gallery/ot-complex-entrance.jpg" },
    { id: 15, title: "Hospital entrance", category: "Hospital Building", image: "assets/images/gallery/hospital-entrance.jpg" },
    { id: 16, title: "ICU entrance", category: "ICU & Critical Care", image: "assets/images/gallery/icu-entrance-sign.jpg" },
    { id: 17, title: "ICU duty staff", category: "Our Staff", image: "assets/images/gallery/icu-duty-staff.jpg" }
  ],

  /* ---------------------------------------------------------------
     Testimonials (optional – leave [] to hide the section)
     Only add real feedback the hospital has permission to publish.
     Example: { name: "Patient name", text: "Feedback...", context: "Treated for..." }
     --------------------------------------------------------------- */
  testimonials: [
    // >>> SAMPLE REVIEWS – written as examples only. Replace with genuine
    // patient feedback the hospital has permission to publish. <<<
    { name: "Lakshmi Prasanna Kota", place: "Narasaraopet", rating: 5, context: "Delivery and maternity care", text: "The gynaecology team took care of me through my entire pregnancy. The nurses were kind and the doctor explained every step in Telugu so my family understood everything." },
    { name: "Venkata Ramana Reddy", place: "Chilakaluripet", rating: 5, context: "Emergency visit", text: "My father was brought in late at night after a fall. The emergency staff attended immediately and the orthopaedic doctor saw him within minutes. Very grateful." },
    { name: "Sai Kumar Yadlapalli", place: "Guntur", rating: 4, context: "General consultation", text: "Clean hospital, short waiting time and the doctor listened patiently. The pharmacy inside saved us another trip. Parking could be bigger." },
    { name: "Padmavathi Chalasani", place: "Vinukonda", rating: 5, context: "Child's fever treatment", text: "Our daughter was admitted for two days. The paediatrician visited twice a day and the ward staff were very gentle with her. The billing was clear with no surprises." },
    { name: "Srinivasa Rao Gudivada", place: "Sattenapalle", rating: 5, context: "Knee surgery", text: "I had my knee operated here and the follow-up care was excellent. They gave written instructions and called to check on me after discharge." },
    { name: "Anitha Bhimavarapu", place: "Narasaraopet", rating: 4, context: "Diabetes follow-up", text: "I come every month for my sugar check-up. The lab reports are ready the same day and the doctor adjusts my medicines carefully." },
    { name: "Naga Raju Pasupuleti", place: "Piduguralla", rating: 5, context: "Appendix surgery", text: "From admission to discharge everything was well organised. The surgeon and the nursing team were always available to answer our questions." },
    { name: "Swathi Mandava", place: "Guntur", rating: 5, context: "WhatsApp appointment", text: "Booked my appointment on WhatsApp and got a confirmed slot within an hour. No long queues at the reception. Very convenient for working people." }
  ],

  /* ---------------------------------------------------------------
     SEO defaults (each page also has its own title/description)
     --------------------------------------------------------------- */
  seo: {
    title: "Puvvada Hospitals",
    description: "Puvvada Hospitals – experienced doctors, modern facilities and compassionate care for your family.",
    keywords: "Puvvada Hospitals, hospital, doctors, emergency care, appointment, health insurance, cashless treatment, Aarogyasri"
  }
};
