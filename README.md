# The Nature Resort · Dambulla

A premium, frontend-only website for **The Nature Resort**, a family-run garden retreat in Aluthwaththa, Dambulla, Sri Lanka — in the heart of the Cultural Triangle.

Built with a calm, botanical design language: forest green and cream, editorial serif typography, generous photography and unhurried motion.

![Next.js](https://img.shields.io/badge/Next.js-15.5-173B2C?style=flat-square)
![React](https://img.shields.io/badge/React-19-173B2C?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-173B2C?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-173B2C?style=flat-square)

## Pages

| Route | What is there |
| --- | --- |
| `/` | Editorial hero, resort story, rooms, experiences, breakfast, amenities, gallery, reviews, location map, FAQs and booking CTA |
| `/rooms` | All three room types with rates and quick facts |
| `/rooms/[slug]` | Room detail, photo tour, amenities, booking estimate and policies |
| `/experiences` | Cave temple, Sigiriya, Minneriya, the garden, nearby places and a suggested two-day itinerary |
| `/gallery` | Filterable photo gallery with keyboard-accessible lightbox |
| `/about` | The family story, values and a slow day at the resort |
| `/contact` | Contact cards, enquiry form, illustrated map, directions and FAQs |
| `/book` | Full booking-request flow with live stay estimate |
| `/privacy`, `/terms` | Privacy and booking/cancellation policies |
| `not-found` | Custom 404 page |
| `sitemap.xml`, `robots.txt` | Generated SEO routes |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

## Stack

- **Next.js 15** (App Router, static generation for all content pages)
- **React 19** + **TypeScript**
- **Tailwind CSS 3.4** with a custom botanical palette
- **Framer Motion** for page-load and scroll reveals
- **Lucide** icons
- **next/font/local** — Fraunces (display) and Manrope (body), self-hosted so builds do not depend on Google Fonts
- No database, CMS or API routes

## Project structure

```text
src/
├─ app/                 # routes, layout, metadata, sitemap, robots
│  ├─ fonts/            # self-hosted variable font files
│  └─ globals.css       # design system, fields, grain, motion helpers
├─ components/          # header, footer, hero, cards, forms, map, gallery…
└─ data/site.ts         # all property content: rooms, rates, experiences,
                        # reviews, amenities, FAQs, gallery and site details
public/
├─ images/              # resort photography (optimised local copies)
└─ images/places/       # destination photography
```

Most copy and pricing can be changed in `src/data/site.ts`. Colours and type tokens live in `tailwind.config.ts`.

## Important notes

- **This is a frontend-only demonstration.** The booking and contact forms validate on the client and show a success state; they do not send email or create reservations. Connect them to an API, email service or booking engine before going live.
- **Contact details are placeholders.** The phone number, email address and WhatsApp link in `src/data/site.ts` are plausible examples and must be replaced with the property's real details.
- **Reviews are representative.** The 9.1/10 score and category scores are taken from the Booking.com listing. Individual review quotes are illustrative paraphrases based on review highlights, not verbatim guest posts. The UI labels them accordingly.
- **No Wi-Fi is intentional.** The listing has no internet facility, so the site presents it honestly as a digital detox; mobile data is noted as available in Dambulla.
- **Rates** are shown in LKR, start from LKR 7,819 for a Deluxe Double, and include an 18% tax/fee estimate. Final rates are confirmed by the property.

## Photo credits

- **Resort photography** © The Nature Resort, supplied by the property.
- **Dambulla Cave Temple** © Pierre André Leclercq, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), via Wikimedia Commons.
- **Sigiriya / Pidurangala** — Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- **Minneriya National Park** — Wikimedia Commons, [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- **Fraunces** and **Manrope** are licensed under the [SIL Open Font License](https://openfontlicense.org/).

## Deploy

The site is ready for [Vercel](https://vercel.com/new) or any Node host that supports Next.js. Push the repository, import it, and use the default build command (`npm run build`). No environment variables are required.
