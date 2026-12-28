# Solenne: project memory

@AGENTS.md

Marketing website for a **fictional** Nigerian solar company, built as a portfolio project. Its job is to turn residential and commercial visitors into qualified enquiries.

- Brief: `C:\Users\FORTUNE\Downloads\solar-energy-company-project-brief.md`
- Approved plan, including the Leonardo/Seedance video plan: `C:\Users\FORTUNE\.claude\plans\ethereal-skipping-sloth-of-d62aec8d-8b6e-46fc-a39c-129e0d28f282.md`

## Status (28 December 2026)

**Now: milestone 4.** The code is finished and tested. It runs as a preview until the user creates the accounts and fills in `.env.local`.

| Milestone | State |
|---|---|
| 1. Foundation | Done |
| 2. Homepage | Done |
| 3. Inner pages | Done |
| 4. Quote form, contact form, Supabase, Turnstile, Resend | Code done. **Waiting for the user's Supabase, Turnstile and Resend keys**, then test with the real services |
| 5. Sanity content and Studio | Not started |
| 6. Real video and images | Started: 720p film in the hero (user is keeping 720p for now) the user's four photos in the day-to-night section, and photos for every other scene. No drawings are left |
| 7. SEO, accessibility, performance, full tests | Not started |

The staff dashboard is Phase 2 and gets its own plan.

## Decisions

- **Name:** Solenne is temporary and hasn't been checked for existing companies. Change it only in `src/config/site.ts`.
- **Style reference:** legora.com for layout, spacing and restraint. Never copy its text, logo, fonts, images or green palette.
- **Showpiece:** one Nigerian home from dawn to night, controlled by scroll.
- **Content editing** will happen in Sanity Studio at `/studio`. Phase 2's `/admin` is for enquiries only.
- **Homepage below the hero (redesigned December 2026):** full-width photo pairs, one interactive section (`after-dark.tsx`, whose choices carry into the quote form through `?run=`) and a two-part process. The user rejected a chart-style version of that section, so avoid anything that looks like a dashboard.
- **Native `<details>` and `<dialog>`** are used for the FAQ and mobile menu. The forms use native inputs too, so shadcn/ui isn't needed.

## Visual system

Tokens are in `src/app/globals.css`.

- **Colour:** `ink` #10253a, `ink-deep` #0a1826, `paper` #fafaf7, `sand` #e5e0d6. `amber` #e9a23b is for small accents only, never text on a light background.
- **Type:** Commissioner, regular weight, with its flare axis raised for headings. Sizes: `text-hero` (homepage hero only), `text-display` (inner page titles), `text-title`, `text-heading`. Only the hero is loud.
- **Glass:** the `glass` utility gives frosted panels for menus and labels over images. These have rounded corners.
- **Legora audit (December 2026):** it is built in Framer (Motion inside). Its feel comes from a scroll-controlled film, glass labels, a word-by-word hero fade and otherwise still sections. No GSAP, Lenis or Three.js needed. A day-to-night film is the next step, once the user approves its cost.
- **Shape:** pill buttons with a circled arrow, square-cornered images, thin rules, no shadows.
- **Motion:** 500ms, `cubic-bezier(0.625, 0.05, 0, 1)`. No scroll hijacking. Always provide a reduced-motion version.
- **Hero:** keep the dark gradient so text is readable over any footage.

`src/components/art/scene.tsx` maps each scene name to a photo and its crop position. In the final day-to-night footage the house sits right of centre, because captions cover the left.

## Media

- **Hero film:** a drone shot over an industrial rooftop in Nigeria, from the user's own script. Made with Seedance 2.6 in Leonardo (`bytedance/seedance-2.6`, 10s, audio off).
- Masters live in `media-source/` (not in git). Rebuild the web files with `node scripts/build-hero-media.mjs <master> [desktopHeight]`. The end dissolves into the opening so it loops.
- **Day-to-night photos:** `public/media/home/{dawn,midday,dusk,night}.jpg`, made by the user in Nano Banana, 1344x756. They line up pixel for pixel, so the section crossfades them. Any replacement must keep the same framing.
- **Other scenes:** `public/media/scenes/{office,warehouse,battery,bungalow}.jpg`, also made by the user in Nano Banana. The battery photo has the name SOLENNE on the equipment, so it needs remaking if the name changes.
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
- `src/components/home/`, `page/`, `enquiry/`, `layout/`, `ui/`: sections and shared parts
- Quote links use `/request-a-quote?type=` with an `EnquiryType` from `src/lib/content/types.ts`

## Enquiries

- `src/lib/enquiries/questions.ts` holds every question. The form, validation and emails all read it, so add or change questions there only.
- `process.ts` is the order of steps (validate, spam check, save, email), with no outside services, so it can be unit tested. `services.ts` connects Supabase, Turnstile and Resend.
- **Preview:** with no Supabase keys and `SITE_IS_LIVE` not true, the forms say they're a preview and save nothing.
- `supabase/migrations/`: run `0001`, then `0002` (nightly deletion, needs pg_cron). Tables have no public access. `0001` was tested on PostgreSQL 17; `0002` hasn't been run yet.
- The site key and preview state are fixed at build time, so rebuild after changing keys.
- The customer's email never repeats what they typed, so the form can't be used to send spam. Logs hold references only.

## Hosting

- Live on Vercel since 28 December 2026: https://solenne-omega.vercel.app, project `solenne` in the team **fortune's projects** (the user chose it; `.vercel/project.json` holds the link). It runs in preview mode with no keys, and `noindex`.
- An older copy is at https://solenne-virid.vercel.app in the user's other Vercel account. Don't deploy there. Ask before deleting it.
- Connected to GitHub (`fortune025/Solenne1`), so **pushing to `main` updates the live site**. Run every check first, and ask before pushing. For a manual deploy use `npx vercel@latest deploy --prod`, not the old global `vercel` 37.
- `vercel link` rewrites `.gitignore` and creates `.env.local`; check both afterwards.
- Keys for the live site go in Vercel's project settings, then redeploy.

## Working here

- Dev server: `npm run dev`, port 3000
- Before finishing: `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, then `npm run test:e2e` (needs the build, uses installed Chrome, always runs with blank keys)
- Check layouts at 320, 375, 768, 1024 and 1440px
- Local commits at milestones are approved. Ask before pushing or deploying.
- The user puts keys in `.env.local`. Never ask for them in chat.

## Known issues

- Unknown project, service and guide addresses show "not found" with a 200 status instead of 404. Revisit in milestone 7.
- Not yet tested: a real iPhone, or Lighthouse.
