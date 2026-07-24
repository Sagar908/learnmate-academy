# LearnMate Academy

A production-quality demo website for a fictional Maths & English coaching institute, built with **Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS v4**.

The project is purpose-built as a sandbox for learning **Google Tag Manager (GTM)**, **Google Analytics 4 (GA4)** and **Looker Studio**. Analytics is **not** wired up yet — the site ships with a clean, provider-agnostic tracking layer full of placeholder functions so you can connect GTM/GA4 later without touching any UI code.

## Tech stack

- Next.js 15 (App Router, Server Components)
- TypeScript (strict)
- Tailwind CSS v4
- Next Image for optimised, remote dummy imagery
- Zero UI dependencies (icons are inline SVGs)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # eslint
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, features, courses, testimonials, FAQ, newsletter |
| `/courses` | Course listing |
| `/courses/maths` | Maths Mastery detail |
| `/courses/english` | English Excellence detail |
| `/about` | Story, mission, team, stats |
| `/contact` | Contact form + details |
| `/book-demo` | 4-step Book Demo flow |
| `/franchise` | Franchise info + enquiry form |
| `/find-centre` | Centre search |
| `/thank-you` | Post-submission confirmation |

Global `loading.tsx`, `error.tsx` and `not-found.tsx` are included, and every page exports its own `metadata`.

## Booking flow

`/book-demo` implements a 4-step wizard:

1. **Choose Course**
2. **Choose Centre**
3. **Student Details**
4. **Confirmation**

It accepts `?course=` and `?centre=` query params to pre-select options (used by CTAs across the site).

## Tracking layer (placeholders only)

All analytics logic lives in `src/lib/tracking/`:

```
src/lib/tracking/
├── types.ts       # Event names + typed payloads (provider-agnostic)
├── tracking.ts    # dispatch() — the single choke-point for all events
├── events.ts      # Named helpers the UI calls
└── index.ts       # Barrel export
```

Available helpers:

- `trackPageView()` — fired on every route change (`PageViewTracker`)
- `trackBookDemo()` — Book Demo buttons + each step of the booking flow
- `trackContactForm()` — Contact form submit
- `trackPhoneClick()` — every `tel:` link ("Call Now")
- `trackFranchise()` — Franchise form submit
- `trackSearch()` — Find a Centre search
- `trackDownload()` — Download Brochure buttons
- `trackVideo()` — Watch Video interactions
- `trackNewsletterSignup()` — Newsletter form
- `trackCtaClick()` — generic CTA buttons (hero, nav, WhatsApp, etc.)

Right now `dispatch()` only logs events to the browser console in development. Open DevTools and interact with the site to watch events fire.

### Connecting GTM / GA4 later

You only need to edit **one file**: `src/lib/tracking/tracking.ts`.

Inside `dispatch()`, push to the data layer or call gtag:

```ts
// Google Tag Manager
window.dataLayer?.push({ event, ...params });

// or Google Analytics 4
window.gtag?.("event", event, params);
```

And add the GTM/GA4 snippet inside `initTracking()` (called once from a client component). No component changes required.

## Phone links

All phone links use real `tel:` hrefs, e.g. `tel:+911234567890`, and fire `trackPhoneClick()`.

## Project structure

```
src/
├── app/                     # App Router pages, layouts, loading/error
├── components/
│   ├── layout/              # Navbar, Footer, PageHeader
│   ├── ui/                  # Button, Container, Section, Reveal, icons
│   ├── common/              # CourseCard, FAQ, Testimonials, Newsletter,
│   │                        # WhatsApp, CTA band, phone/video/download buttons
│   ├── forms/               # Contact, BookDemo (multi-step), Franchise, Find Centre
│   ├── home/                # Hero
│   └── courses/             # CourseDetail
└── lib/
    ├── data/                # Dummy data (courses, centres, testimonials, faqs, site)
    ├── tracking/            # Analytics placeholders
    └── utils.ts
```

## Notes

- All images are remote dummy placeholders (Unsplash & Pravatar) configured in `next.config.ts`.
- Data is entirely fictional and lives in `src/lib/data/`.
- A floating WhatsApp button is present on every page.
