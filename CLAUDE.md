# Solenne: project memory

@AGENTS.md

Marketing website for a **fictional** Nigerian solar company, built as a portfolio project. Its job is to turn residential and commercial visitors into qualified enquiries.

- Brief: `C:\Users\FORTUNE\Downloads\solar-energy-company-project-brief.md`
- Approved plan, including the Leonardo/Seedance video plan: `C:\Users\FORTUNE\.claude\plans\ethereal-skipping-sloth-of-d62aec8d-8b6e-46fc-a39c-129e0d28f282.md`

## Status (28 December 2026)

**Now: refining the visuals.** The user paused milestone 4 to do this first. Don't start it until they say so.

| Milestone | State |
|---|---|
| 1. Foundation | Done |
| 2. Homepage | Done, with placeholder artwork |
| 3. Inner pages | Done |
| 4. Quote form, contact form, Supabase, Turnstile, Resend | **On hold** |
| 5. Sanity content and Studio | Not started |
| 6. Real video and images | Started: 720p film in the hero (user is keeping 720p for now) and the user's four photos in the day-to-night section. Office, warehouse and battery scenes still use drawings |
| 7. SEO, accessibility, performance, full tests | Not started |

The staff dashboard is Phase 2 and gets its own plan.

## Decisions

- **Name:** Solenne is temporary and hasn't been checked for existing companies. Change it only in `src/config/site.ts`.
- **Style reference:** legora.com for layout, spacing and restraint. Never copy its text, logo, fonts, images or green palette.
- **Showpiece:** one Nigerian home from dawn to night, controlled by scroll.
- **Content editing** will happen in Sanity Studio at `/studio`. Phase 2's `/admin` is for enquiries only.
- **Native `<details>` and `<dialog>`** are used for the FAQ and mobile menu. Decide on shadcn/ui when the forms are built.

## Visual system

Tokens are in `src/app/globals.css`.

- **Colour:** `ink` #10253a, `ink-deep` #0a1826, `paper` #fafaf7, `sand` #e5e0d6. `amber` #e9a23b is for small accents only, never text on a light background.
- **Type:** Commissioner, regular weight, with its flare axis raised for headings. Sizes: `text-display`, `text-title`, `text-heading`.
- **Shape:** pill buttons with a circled arrow, square-cornered images, thin rules, no shadows.
- **Motion:** 500ms, `cubic-bezier(0.625, 0.05, 0, 1)`. No scroll hijacking. Always provide a reduced-motion version.
- **Hero:** keep the dark gradient so text is readable over any footage.

Artwork in `src/components/art/` is temporary drawings, still used for the office, warehouse and battery scenes. Home scenes use the photos, except the Enugu bungalow, which needs its own image because the photos show a two-storey house. In the final day-to-night footage the house sits right of centre, because captions cover the left.

## Media

- **Hero film:** a drone shot over an industrial rooftop in Nigeria, from the user's own script. Made with Seedance 2.6 in Leonardo (`bytedance/seedance-2.6`, 10s, audio off).
- Masters live in `media-source/` (not in git). Rebuild the web files with `node scripts/build-hero-media.mjs <master> [desktopHeight]`. The end dissolves into the opening so it loops.
- **Day-to-night photos:** `public/media/home/{dawn,midday,dusk,night}.jpg`, made by the user in Nano Banana, 1344x756. They line up pixel for pixel, so the section crossfades them. Any replacement must keep the same framing.
- **Image mood:** aerial drone view, hazy and muted like the hero. The user rejected an eye-level house with a pink sky.
- **Credits:** 10s costs 3,100 at 720p, 7,650 at 1080p and 12,300 at 4K (December 2026). Always state the cost and get the user's OK before generating.

## Content rules

- Label sample projects as samples. No invented statistics, outcomes, testimonials, certifications, partners, team members or guarantees.
- Don't invent contact details. Values left `null` in `src/config/site.ts` stay hidden.
- Write plainly for customers. Say what a result depends on instead of promising it.
- Keep the demo notice, and `noindex` unless `SITE_IS_LIVE=true`.

## Code map

- `src/app/(website)/`: public pages
- `src/lib/content/`: the only way pages read content. It returns `content/seed/` for now, and Sanity later.
- `src/components/home/`, `page/`, `layout/`, `ui/`: sections and shared parts
- Quote links use `/request-a-quote?type=` with an `EnquiryType` from `src/lib/content/types.ts`

## Working here

- Dev server: `npm run dev`, port 3000
- Before finishing: `npx tsc --noEmit`, `npm run lint`, `npm run build`
- Check layouts at 320, 375, 768, 1024 and 1440px
- Local commits at milestones are approved. Ask before pushing or deploying.
- The user puts keys in `.env.local`. Never ask for them in chat.

## Known issues

- `/request-a-quote` doesn't exist yet, so quote buttons reach the "not found" page (milestone 4).
- Unknown project, service and guide addresses show "not found" with a 200 status instead of 404. Revisit in milestone 7.
- `.gitignore` has `.env*`, which would also ignore `.env.example`. Add an exception when creating it.
- Not yet tested: a real iPhone, or Lighthouse.
