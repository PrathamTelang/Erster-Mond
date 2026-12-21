# Erster Mond

Independent creative technology company site. White, ink and neutral grey,
editorial typography, coded project plates and one restrained phase motif. Built
with Next.js App Router, React, TypeScript, Tailwind CSS v4 and Motion.

## Run

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build
pnpm start
pnpm typecheck
pnpm lint
```

Requires Node 20.9+ (developed on Node 22).

## Routes

| Route              | Purpose                                              |
| ------------------ | ---------------------------------------------------- |
| `/`                | Home: hero, premise, selected work, systems, six services, process, studio, contact |
| `/work`            | Work index, four concept projects                    |
| `/work/[slug]`     | Case study: context, approach, artifact, build, credits, gallery |
| `/studio`          | Studio position, principles, facts                   |
| `/services`        | Six disciplines with anchored detail sections        |
| `/contact`         | Enquiry form and direct contact details              |
| `/imprint`         | Legal notice with explicit pre-launch gaps           |
| `/privacy`         | Privacy notice with explicit pre-launch gaps         |
| `/this-*`          | Custom 404 via `app/not-found.tsx`                   |

SEO: metadata per page, canonical URLs, Open Graph and Twitter images,
`sitemap.xml`, `robots.txt`.

## Content and configuration

- `lib/site.ts` — name, description, domain, email, availability, navigation,
  social links. Values marked `PLACEHOLDER` must be replaced before launch.
- `lib/projects.ts` — the four concept projects (Relay, Aurel, Meridian,
  Field Notes), all clearly labelled **Concept**. Facts, credits, galleries and
  next project links live here.
- `lib/aurel.ts` — copy and media slots for the Aurel case study. Project
  photographs are supplied separately; `components/aurel/aurel-media.tsx` is the
  single place to swap the coded stand-ins for those files. The project film at
  `public/assets/aurel/aurel.mp4` plays in the Aurel cover across the home page,
  work index and case study, over a coded fallback plate.
- `lib/services.ts` — the six service disciplines:
  website design, website development, custom software, business automation,
  integrations and digital products.
- `lib/moon.ts` — moon-phase calculation used by the footer mark.

No client names, testimonials, awards, statistics, founding dates or team sizes
are invented anywhere. The projects are self-initiated concept work and are
labelled as such in the UI and page metadata.

## Contact form

`POST /api/contact` validates name, email and message server-side, uses a
honeypot field (`website`) and an in-memory rate limit. Delivery goes through
Resend's REST API.

Copy `.env.example` to `.env.local` and set:

```bash
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=hello.erstermond@gmail.com
CONTACT_FROM_EMAIL=Erster Mond <hello.erstermond@gmail.com>
```

Until the key and from-address exist, the contact page shows an upfront
"Form not connected" notice, the submit button is disabled, and the API returns
an honest `503 not_configured` rather than a fake success. Configure a verified
Resend sending domain before launch.

## Visual system

- Tokens and type scale: `app/globals.css` (`@theme`). White paper, near-black
  ink, neutral grey support colours and no decorative chromatic accent.
- Fonts: Archivo for display and text, Instrument Serif for italic emphasis,
  JetBrains Mono for metadata, all via `next/font/google`.
- Project imagery is entirely coded SVG/CSS in
  `components/visuals/project-visual.tsx`, `project-artifact.tsx`,
  `studio-plate.tsx`, `hero-diagram.tsx` and `system-map.tsx`. No stock
  photography or invented client assets.
- Motion: entrance and in-view only, plus one scroll-linked process arc.
  Everything is disabled or neutralised under `prefers-reduced-motion`.

## Accessibility

- Semantic landmarks and one `h1` per page.
- Skip link, visible focus rings, native `<dialog>` mobile menu with focus trap,
  Escape close and scroll lock.
- Descriptive `aria-label`s on coded plate graphics.
- Minimum 44px interactive targets for navigation and standalone links; inline
  paragraph links keep natural text flow.
- Reduced-motion rendering verified by the audit harness.

## QA

`scripts/audit.mjs` drives headless Chrome over the production build at 1440,
1024, 768 and 390px for all routes. It checks status codes, console/page errors,
failed requests, horizontal overflow, heading structure, font loading, tap
targets, the mobile menu, reduced motion and the contact API contract.

```bash
node scripts/audit.mjs        # full matrix
node scripts/audit.mjs quick  # desktop + mobile
```

Results and screenshots are written to `qa/`. Lighthouse JSON reports for home,
a case study, services and contact are also in `qa/`.

## Before launch

Replace or confirm:

1. Registered legal entity, business address, VAT ID and responsible person.
2. Production domain, enquiry email and social profile URLs (or remove socials).
3. Availability copy.
4. Resend API key, verified sending domain and recipient mailbox.
5. Hosting provider details referenced in the privacy notice.
6. Any real client work, if it replaces the concept projects.
