# Puvvada Hospitals – Website

A fully static, responsive, multi-page website built with HTML5, CSS3, Bootstrap 5, Bootstrap Icons and vanilla JavaScript. No build step, no backend, no database. Upload the folder to any static or shared hosting and it works.

> **Important:** the site currently contains **sample placeholder data and placeholder images** so the layout can be previewed. Replace everything in `assets/data/information.js` and the images in `assets/images/` with the hospital's real information before going live.

---

## Folder structure

```
puvvada-hospitals/
├── index.html            Home
├── about.html            About us
├── doctors.html          Doctor directory (search + speciality filter)
├── gallery.html          Photo gallery with lightbox
├── contact.html          Contact details, map and message form
├── assets/
│   ├── css/style.css     All custom styling
│   ├── js/
│   │   ├── common.js     Header, footer, WhatsApp links, shared helpers
│   │   ├── home.js       Home page sections
│   │   ├── doctors.js    Doctor listing, search, filters, details modal
│   │   ├── gallery.js    Gallery grid, filters, lightbox
│   │   └── contact.js    Contact cards, map, form validation
│   ├── data/information.js   <-- THE ONLY FILE YOU EDIT FOR CONTENT
│   └── images/
│       ├── logo.jpg      Original logo as supplied
│       ├── logo.png      Transparent version used by the site
│       ├── placeholder.svg  Shown automatically when an image is missing
│       ├── banners/      Hero image
│       ├── hospital/     About / infrastructure / CTA photos
│       ├── doctors/      Doctor photographs
│       └── gallery/      Gallery photographs
└── README.md
```

---

## 1. How to run the website

**Locally:** double-click `index.html`. Every page works directly from the file system.

For the most accurate preview (Google Fonts, map embed and so on behave exactly like production), serve the folder over HTTP:

```bash
# Option A – Node.js
npx serve puvvada-hospitals

# Option B – Python
cd puvvada-hospitals
python -m http.server 8080
```

Then open `http://localhost:8080` (or the URL printed in the terminal).

An internet connection is needed the first time so the browser can fetch Bootstrap, Bootstrap Icons and the Google Fonts from their CDNs.

---

## 2. How to change the hospital logo

1. Copy your logo into `assets/images/` as `logo.png`. A transparent PNG works best; the current one is a 512 × 512 px mark with the pink background removed from `logo.jpg`.
2. In `assets/data/information.js` update:
   ```js
   logo: "assets/images/logo.png",
   favicon: "assets/images/logo.png",
   ```
3. Optional: update the `<link rel="icon">` and `og:image` lines in the `<head>` of each HTML page so social previews and the tab icon use the new file too. (The favicon is also set automatically from `information.js`.)

The logo appears in the header and footer of every page automatically.

---

## 3. How to add or remove doctors

Open `assets/data/information.js` and edit the `doctors` array. Each doctor is one object:

```js
{
  id: 7,                                 // unique number
  name: "Dr. Full Name",
  qualification: "MBBS, MD",
  speciality: "General Medicine",        // use the same spelling as in `specialities`
  experience: "15 years",                // leave "" to hide
  designation: "Senior Consultant",
  image: "assets/images/doctors/dr-full-name.jpg",
  description: "Short profile written by the hospital.",  // leave "" to hide
  availability: "Mon - Sat, 10 AM - 2 PM", // leave "" to hide
  featured: true                         // true = also shown on the home page
}
```

- **Add a doctor:** copy one block, paste it inside the array, change the values. Remember the comma between blocks.
- **Remove a doctor:** delete that block (and the trailing comma if it was the last one).
- Empty fields are hidden automatically. The "View details" button appears only when the doctor has a description, experience or availability.
- The speciality filter on the Doctors page is built from the `specialities` list plus any speciality used by a doctor.

---

## 4. How to change doctor photographs

1. Save the photo in `assets/images/doctors/` (portrait, 800 × 880 px matches the card exactly; any portrait JPG works). Current photos are named after the doctor, for example `dr-puvvada-sai-lakshmi.jpg`.
2. Set the doctor's `image` field in `information.js` to that path, for example `"assets/images/doctors/dr-rao.jpg"`.

If a photo cannot be found the site shows `assets/images/placeholder.svg` instead of a broken image.

---

## 5. How to add gallery photographs

1. Save the photo in `assets/images/gallery/` (landscape, about 1200 × 900 px, JPG, ideally under 300 KB).
2. Add an entry to the `gallery` array in `information.js`:
   ```js
   { id: 13, title: "New ICU wing", category: "Hospital Facilities", image: "assets/images/gallery/icu-wing.jpg" }
   ```
3. The category filter buttons are generated from the categories you use. Suggested categories: `Hospital Building`, `Reception`, `Patient Rooms`, `Hospital Facilities`, `Medical Equipment`, `Doctors and Staff`, `Hospital Events`.

The first five gallery items also appear on the home page, and the first four on the About page.

---

## 5b. How to edit patient reviews

The home page shows a reviews carousel built from the `testimonials` array in `information.js`. Each review looks like:

```js
{ name: "Lakshmi Prasanna Kota", place: "Narasaraopet", rating: 5, context: "Delivery and maternity care", text: "The review text..." }
```

- `rating` is 1 to 5 stars; `place` and `context` are optional.
- Reviews are shuffled on every page load so a different set leads each time.
- The entries shipped with the site are **samples**. Replace them with genuine feedback the hospital has permission to publish, or set `testimonials: []` to hide the section.

---

## 6. How to change hospital contact details

In `information.js`, edit the `contact` object:

```js
contact: {
  phone: ["+91 98765 43210", "+91 98765 43211"],  // first number is the primary one
  emergencyPhone: "+91 98765 43212",
  whatsapp: "919876543210",   // digits only, with country code, no + or spaces
  email: "info@example.com",
  ...
  workingHours: [
    { days: "Monday - Saturday", time: "9:00 AM - 8:00 PM" },
    { days: "Sunday", time: "9:00 AM - 1:00 PM" }
  ]
}
```

These values update the header, footer, home page, contact page, quick-access strip and the mobile call bar at once.

**WhatsApp:** every "Book appointment" button opens WhatsApp with the message from `appointment.whatsappMessage`. Doctor cards use `appointment.doctorMessage` where `{doctor}` is replaced by the doctor's name. If the WhatsApp number is empty or invalid, the buttons fall back to a phone call link.

**Contact form:** `contactForm.mode` controls what happens on submit:
- `"whatsapp"` – opens WhatsApp with the form content pre-filled (nothing is emailed).
- `"demo"` – shows the `demoSuccessMessage` only.

---

## 7. How to update social media URLs

Edit the `socialMedia` object. Leave a value as `""` to hide that icon everywhere.

```js
socialMedia: {
  facebook: "",
  instagram: "https://www.instagram.com/puvvadahospitals/",
  youtube: "",
  linkedin: "",
  twitter: ""
}
```

All social links open in a new tab with `rel="noopener noreferrer"`.

---

## 8. How to update the hospital address

Edit `contact.address`:

```js
address: {
  street: "12-3-45, Main Road",
  area: "Near Bus Stand",
  city: "Vijayawada",
  district: "NTR",
  state: "Andhra Pradesh",
  pincode: "520001",
  country: "India"
}
```

Empty parts are skipped when the address is displayed.

---

## 9. How to update the Google Maps location

Two options:

**Option A (automatic):** leave `mapEmbedUrl` empty. The site builds a map from `contact.mapQuery` (a search phrase such as `"Puvvada Hospital, Palanadu Road, Narasaraopet"`), or from the address if `mapQuery` is empty.

**Option B (exact pin, recommended):**
1. Open Google Maps, find the hospital, click **Share → Embed a map**.
2. Copy only the URL inside `src="..."` of the iframe code.
3. Paste it into `contact.mapEmbedUrl`.
4. Optionally paste the normal "Share → Copy link" URL into `contact.mapsLink` so "Get directions" buttons open that exact place.

---

## 10. How to deploy the website to hosting

Upload the **contents** of the `puvvada-hospitals` folder (not the `promt` folder) so that `index.html` sits in the web root.

- **Shared hosting (cPanel / FTP):** upload everything into `public_html/`.
- **Netlify:** drag the folder onto app.netlify.com, or connect a Git repository.
- **GitHub Pages:** push the folder to a repository and enable Pages for the root.
- **Vercel / Cloudflare Pages:** import the repository; no build command, output directory `/`.

All paths are relative, so the site also works inside a sub-folder such as `example.com/hospital/`.

### Before going live – checklist

- [ ] Replace every value in `assets/data/information.js` with real information.
- [x] Hospital photographs added (hero, page blocks and gallery). Unedited originals are kept outside the site in `../hospital-photos-originals/`.
- [ ] Set the real WhatsApp number (digits only).
- [ ] Paste the Google Maps embed URL.
- [ ] Update `<title>`, `<meta name="description">` and `og:` tags in each HTML page if you want different wording.
- [ ] Open every page on a phone and a desktop and click every button once.

---

## Editing tips

- Use a code editor such as VS Code; it highlights missing commas and quotes.
- After editing `information.js`, refresh the page. If a page goes blank, open the browser console (F12) – a syntax error in `information.js` is the usual cause.
- Icons are from [Bootstrap Icons](https://icons.getbootstrap.com/). Use the class name shown there, for example `bi-heart-pulse`.
