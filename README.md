# Cabinet El-Firdaous

Site trilingue (français, arabe, anglais) du cabinet de kinésithérapie El-Firdaous, Chlef.
Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, next-intl.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` **before building for production**:
canonical URLs, hreflang, the sitemap and social previews depend on it.

## Online version

Every push to `main` publishes the site at https://merouarh.github.io/Firdaous/ (`.github/workflows/pages.yml`).
In the repository settings, **Pages → Source** is best set to **GitHub Actions**: otherwise GitHub
briefly publishes this README on each push before the site replaces it.
`npm run build:pages` makes the same static files locally, in `out/`.

## Where to change things

| What | File |
| --- | --- |
| Phones, WhatsApp number, links, hours, women's and men's days | `src/data/clinic.ts` |
| Interface text, including the WhatsApp message (`cta.message`) | `src/messages/{fr,ar,en}.json` |
| Services, articles, FAQ, body map, legal pages | `src/content/{fr,ar,en}/` |
| Team portraits | `src/data/team.ts` (`photo`) |
| Clinic photos | `src/data/gallery.ts` (`photo`) |
| Patient reviews | `src/data/testimonials.ts` |
| Colours and type scale | `src/styles/globals.css` |

The day names are also written out in the `schedule.*Days` messages and in the FAQ: update them if the week changes.
The three languages share TypeScript types, so `npm run typecheck` reports any missing translation in `src/content`.

## To confirm before going live

- Everything highlighted on the legal pages (`[à confirmer]` in `src/content/*/legal.ts`): legal form, licence, tax ID, host, ANPDP status.
- Medical review of the service pages, articles and body map by the practitioners.
- Real portraits and clinic photos.
- Prescription, reimbursement and home-visit answers in the FAQ (currently neutral).

## Notes

- Appointments and the contact form open WhatsApp. Nothing is stored and no booking is confirmed by the site.
- Google Maps and Google Analytics load only after consent. Analytics also needs `NEXT_PUBLIC_GA_ID`.
- Care photos are illustrative images from Pexels, with another clinic's logo retouched out (`scripts/retouch-photos.mjs`).
- `npm run assets:body` regenerates the contour figure, `npm run assets:brand` the logo and icons.
