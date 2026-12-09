# Hyderabad Crop Science Pvt. Ltd. - Website

React + Vite + Tailwind CSS + React Router + Framer Motion + GSAP (ScrollTrigger) + Lucide icons.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview  # preview the build
```

## Pages
Home `/`, About `/about`, Products `/products` (filters + search, URL based), Product detail `/products/:slug`, Gallery `/gallery` (filters + lightbox), Contact `/contact`.

## Where to edit content
- `src/data/company.js` - address, phone, email, hours, Google Maps embed URL, social links. Empty fields show "To be updated"; nothing is invented.
- `src/data/products.js` - all products. Current entries are DEMO data. Replace with label-approved information (composition, crops, usage, registration).
- `src/data/gallery.js`, `src/data/images.js` - gallery and image URLs (Unsplash). Swap for the company's own photos in `src/assets` when available.
- `src/pages/About.jsx` - timeline, certifications are placeholders. Add only verified facts.

## Notes
- Contact form is a frontend-only demo (validation + success state). It does not send data. Connect an API or email service to receive enquiries.
- Lightbox: Esc closes, left/right arrows navigate.
- Animations respect `prefers-reduced-motion`.
