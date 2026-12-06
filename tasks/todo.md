# A New Beginning — GHL Integration + AI Voice Bot

## Context (decided 2026-05-26)

- **GHL sub-account**: New "A New Beginning" sub-account already created. Not yet wired to any MCP. **Approach: drive GHL via Chrome MCP in the browser** (user's preference) instead of adding an MCP server entry.
- **Website**: Next.js 16 app at `/Users/labiffilmhouse/anew-beginning`. Contact form + Referral wizard both POST to `app/api/lead/route.ts`, which currently only `console.log`s. **Needs a real GHL push.**
- **AI Voice Bot platform**: **GHL native Voice AI Agent** (not Vapi).
- **Phone setup**: Client has an existing business number. A GHL number was also purchased. Plan: AI Agent attached to the GHL number; client's existing carrier does an **unconditional forward 24/7** to the GHL number so the AI is the first voice every caller hears. Caller can ask for a human → bot transfers (warm transfer to staff number / takes message after hours).
- **Bot role**: 24/7 qualifier + after-hours + info line (FAQ).
- **Compliance guardrails** (sober-living, HIPAA-adjacent):
  - No medical/clinical advice — defer to staff.
  - No insurance verification on call — collect info only, staff follows up.
  - Crisis/self-harm/overdose → give 988, offer transfer to human or 911.
  - No pricing on call — route pricing questions to admissions.

## Facts received 2026-05-26 (from signed client questionnaire)

Captured in detail in [tasks/knowledge-base.md](knowledge-base.md). Highlights:

- Public phone / admissions warm-transfer: **727-202-7307**
- Business hours: **anytime (24/7)** on the same number
- Registered address: **1651 29th Ave N, St Petersburg, FL 33713**
- Entity: A New Beginning Inc — Florida non-profit, EIN 36-4805962, founded 03/2015
- Owner: David Larry — anewbeginningdlarry2015@gmail.com
- Voice persona: female, warm, conversational; proposed name "Sarah"
- Knowledge base + draft system prompt ready in knowledge-base.md §15

## Inputs still needed from user

- [ ] GHL sub-account login URL / credentials (so I can drive it via Chrome MCP)
- [ ] GHL-purchased phone number (the one the AI agent will be attached to)
- [ ] 727-202-7307's carrier (for the call-forwarding step)
- [ ] Tampa and New Port Richey street addresses (current site shows placeholders)
- [ ] Confirm "Sarah" as agent name (or pick another)
- [ ] Outstanding gaps in knowledge-base.md §13 (rate, pregnancy cutoff, day-one docs, family-caller policy, faith language, VIP list, go-live date, photos, testimonials, GBP status, logo)

---

## Phase 0 — Website data corrections ✅ done 2026-05-26

- [x] Replace `PHONE_NUMBER` / `PHONE_LINK` / `TEXT_LINK` with 727-202-7307 (constants.ts)
- [x] Replace all 9 hardcoded `tel:+18135550123` across pages
- [x] St. Petersburg address → 1651 29th Ave N, St Petersburg, FL 33713
- [x] Tampa + New Port Richey addresses → flagged "call for address" pending owner
- [x] Remove "FARR Certified" trust chip (hero + footer)
- [x] Remove "Insurance Accepted" trust chip
- [x] Remove "FARR certified sober living" SEO keyword (replaced with private-pay / MAT-friendly / same-day variants)
- [x] Rewrite ProcessSteps step 2 — drop "verify insurance"
- [x] Rewrite ProcessSteps step 3 — add "arrive by 8 PM" + transportation
- [x] Rewrite FAQ cost question — no price quoted; route to admissions
- [x] Rewrite FAQ insurance question — private-pay only
- [x] Rewrite FAQ minimum stay — 6 months (was 90 days)
- [x] Add FAQ entries: MAT policy, same-day admissions
- [x] Rewrite HOME_EXPECTATIONS — daily meetings (not weekly), real curfew times, 2x/wk testing
- [x] Rewrite admissions page Financial Responsibility + Payment Options blocks (private-pay, no move-in fee, utilities + drug testing included)
- [x] Rewrite for-referrers "Insurance Coordination" → "Clinical Step-Down" mentioning Windmoor + North Tampa Behavioral
- [x] Rewrite admissions page metadata description
- [x] Typecheck passes

**Still pending (need owner input)**:
- [ ] Tampa street address
- [ ] New Port Richey street address
- [ ] Privacy Policy + Terms of Service pages (required for A2P 10DLC SMS approval)
- [ ] Confirm `info@anewbeginningsoberliving.com` mailbox exists (or fall back to owner email)

## Phase 1 — Wire website forms to GHL ✅ done 2026-05-26

Switched from webhook-trigger pattern to direct Contacts API (cleaner, no iframe clicks, same auth path we'll need for the voice agent).

- [x] Created GHL Private Integration: "Website Lead Intake" with scopes `contacts.readonly` + `contacts.write`
- [x] Stored PIT + Location ID as Vercel env vars (production + preview): `GHL_PIT`, `GHL_LOCATION_ID`
- [x] Rewrote `/api/lead` to call `POST /contacts/upsert` (dedupes on phone/email) + `POST /contacts/{id}/notes` for free-text fields
- [x] Tagging strategy: `website-contact` / `website-referral` + location/timeframe/referrer slug tags so GHL workflows can fan out on tags
- [x] Fails closed with "call (727) 202-7307" message if env vars unset
- [x] Deployed (Vercel `dpl_Aykek2di5974ynLWCnKNCmKsfE9R`)
- [x] End-to-end smoke test: POST to `/api/lead` → contact `LEgqHsX5OBYW7LIbW3cm` appeared in GHL with `website-contact-form` source and `website-contact` tag (phone normalized to E.164)
- [ ] **Owner action**: delete the "Devon Test" contact in GHL (bogus probe data)
- [ ] **Owner-side, when ready**: build the downstream GHL workflows triggered by `website-contact` / `website-referral` tag — SMS thank-you within 2 min, admissions task, internal notification

## Phase 2 — Add GHL site-wide tracking + chat widget

- [ ] Pull the GHL chat widget snippet from the sub-account (Sites → Chat Widget)
- [ ] Add it to `app/layout.tsx` via `next/script` with `strategy="afterInteractive"`
- [ ] Verify widget loads on every page and conversations land in GHL Conversations inbox

## Phase 3 — Calendar embed (admissions tour / call booking)

- [ ] Create a calendar in GHL ("Admissions Call" or "Tour Booking") — duration, availability, notifications
- [ ] Grab the embed code, drop it into `app/contact/page.tsx` (or new section on `/admissions`)
- [ ] Confirm bookings flow into GHL with the right tag

## Phase 4 — AI Voice Agent in GHL ✅ live 2026-05-26

- [x] Created Voice AI agent in GHL: **Sarah** (female voice "Jessica", GPT-4o, advanced/custom mode, ID `6a15d70c456df3c877760f47`)
- [x] Initial greeting: *"Thank you for calling A New Beginning. This is Sarah — how can I help you today?"*
- [x] Pasted full system prompt covering role, qualifying flow, transfer logic, hard rules (no medical advice / no insurance / no pricing / HIPAA-42-CFR-Part-2 / 988-911 crisis), facts to share, and language guardrails
- [x] Action 1: **Transfer to David Larry (Owner)** → +1-727-272-5067, with whisper summary
- [x] Action 2: **Transfer to Ms. Roberson (Assistant Director)** → +1-727-612-6261, with whisper summary
- [x] "Add call summary as a note to the contact" enabled (so every call writes to GHL contact)
- [x] "Receive email notification post call completion" enabled → All Admins
- [x] Disabled "Enable AI Agent as a backup" (AI now answers every call immediately, not as fallback)
- [x] Attached GHL phone number: **(813) 733-6566** — the number callers are forwarded to
- [x] Agent is LIVE — visible in Agent List with channel attached

**Remaining for full go-live**:
- [ ] **Call forwarding**: client's existing carrier needs to unconditionally forward 727-202-7307 → 813-733-6566 (the GHL number). Until that's set up, only people who dial 813-733-6566 directly will hit the AI.
- [ ] Web-call test of Sarah (verify greeting, qualifying flow, both transfer paths, compliance refusals) before exposing to real callers
- [ ] Confirm "Sarah" agent name with David (currently using it by default)
- [ ] Confirm Ms. Roberson's role label ("Assistant Director") with David

- [ ] In GHL sub-account → Voice AI Agent (or Conversation AI → Voice): create new agent
- [ ] Agent persona: warm, calm, plainspoken — "A New Beginning" intake assistant
- [ ] Knowledge base: paste in services, locations (Tampa / St. Pete / New Port Richey), amenities, admissions process, what's covered/not covered conversationally
- [ ] Qualifying flow:
  1. Greet + identify
  2. Who is the call for (self / family member / referrer)?
  3. What stage is the person in (currently using / detoxing / out of treatment / looking for sober living)?
  4. Preferred location
  5. Timing (today / this week / planning ahead)
  6. Capture name + best callback number + email
  7. Offer: schedule a call/tour OR have admissions call back
- [ ] Guardrails (system prompt):
  - No medical advice → "I'm not able to give medical guidance — our admissions team can talk that through with you."
  - No insurance verification → "I can take down your insurance info and our team will verify and call you back."
  - No pricing → "Our admissions team handles pricing directly so they can match it to your situation."
  - Crisis trigger words → 988 + offer transfer / 911
  - "Talk to a person" / "human" → warm transfer to staff number; after hours → take message, tag urgent
- [ ] Attach agent to the GHL-purchased phone number (inbound)
- [ ] Outcomes: every call writes a Contact + Note (transcript) + tag (`voice-ai-qualified`, `voice-ai-afterhours`, `voice-ai-crisis-escalated`) + triggers follow-up workflow (SMS within 2 min thanking caller, task to admissions)

## Phase 5 — Forward existing business number → GHL number

- [ ] Confirm existing number + carrier with user
- [ ] Provide carrier-specific unconditional call-forwarding steps (or do it via Chrome MCP if carrier has a web portal)
- [ ] Test: dial existing business number from a personal phone → should land on the GHL AI agent
- [ ] Document the forwarding setup in a one-pager for the client

## Phase 6 — Smoke test the whole loop

- [ ] Call existing business number → AI answers → run a qualifying script → confirm contact + transcript + tags in GHL
- [ ] Ask AI for a human mid-call → confirm transfer behavior
- [ ] Trigger a crisis phrase → confirm 988 response + escalation tag
- [ ] Submit website contact form → confirm contact in GHL
- [ ] Submit referral wizard → confirm contact + correct tag
- [ ] Book via calendar embed → confirm booking in GHL

---

# Website Design Tightening + SEO / Google Ads Conversion Readiness (planned 2026-07-23)

Full site reviewed in browser (desktop + mobile, all pages) + Lighthouse audit (SEO 91, Accessibility 94, Best Practices 100).

## Findings

**Broken / buggy**
- Fixed header (80–96px tall) overlaps the H1 on every interior page — hero sections have no top offset, so "Start Your Journey Today", "Get in Touch", etc. sit under the nav.
- Contact page renders two near-identical "Get in Touch" sections stacked back-to-back (page hero + ContactPanel).
- Homepage hero has fake, non-functional carousel dots (decorative only) — signals a broken slider.
- `HERO_CONTENT.trustChips` ("Established 2015", "Same-Day Placement", etc.) are defined but never rendered — the strongest trust signals never appear.
- `SEOSection` component is unused keyword-stuffing — delete it.
- Testimonials are fabricated placeholders (e.g. "Sarah K., Case Manager, Tampa General") — a trust risk and a Google Ads policy risk. Need real ones from David or the section comes out.

**SEO gaps (all missing)**
- No `metadataBase`, no canonical URLs, no Open Graph / Twitter tags, no OG image, no favicon.
- No `sitemap.xml`, no `robots.txt`.
- No structured data: no LocalBusiness/Organization schema, no FAQPage schema (the FAQ is a perfect candidate).
- Deprecated `keywords` meta tag in layout (remove).
- Lighthouse flags: color contrast (terra/olive text combos), heading order, non-descriptive "Learn More" links.
- Location pages are thin; Tampa + New Port Richey show "call for address" (NAP inconsistency; blocked on owner).
- hero-bg.png is 1.6MB, logo.png 370KB (Next/Image mitigates, but sources should be compressed).

**Google Ads conversion readiness (all missing)**
- ZERO analytics/tracking: no GA4, no Google Ads tag, no GTM. No conversion events on form submit or phone clicks — ads can't be optimized without this.
- Phone CTA is secondary everywhere; for this audience call-first is likely the primary conversion.
- Above-the-fold content is `opacity: 0` until framer-motion JS runs — hurts perceived speed / LCP on ad clicks.
- ⚠️ **Policy flag for Devon**: Google Ads requires LegitScript certification to run US ads for drug/alcohol addiction services, which typically includes sober living. Verify certification path before spending.

## Todo

### Phase A — Bug fixes (quick) ✅ done 2026-07-23
- [x] Added `.page-hero` utility (globals.css) — clears the fixed header; applied to all 9 interior page heros
- [x] De-duped Contact page (ContactPanel re-titled "Reach Us Directly" instead of a second "Get in Touch")
- [x] Removed fake carousel dots from homepage hero
- [x] Trust chips now render in hero (Established 2015 · Men & Women · Same-Day Placement · 24/7 Support)
- [x] Deleted unused SEOSection component; removed `keywords` meta

### Phase B — SEO foundation ✅ done 2026-07-23
- [x] `metadataBase` (anewbeginningsoberliving.com, overridable via NEXT_PUBLIC_SITE_URL) + canonical on every page + Open Graph/Twitter metadata
- [x] Favicon (`app/icon.png` + `app/apple-icon.png` from logo) + OG image (`app/opengraph-image.jpg`)
- [x] `app/robots.ts` + `app/sitemap.ts` (all 10 pages)
- [x] JSON-LD: Organization (layout) + LocalBusiness (3 location pages via `lib/schema.ts`) + FAQPage (homepage)
- [x] Location page titles → "Sober Living in Tampa, FL" pattern; title template in layout
- [x] hero-bg 1.6MB PNG → 288KB JPEG; logo 370KB → 38KB

### Phase C — Design tightening ✅ done 2026-07-23
- [x] Hero: CSS entrance animation (no JS dependency), visible phone line "answered 24/7", chips row, Call as primary CTA
- [x] Added terra-700 (#8A5F3D, WCAG AA) — all text/button uses of terra-500 on light bg switched; CalloutBanner bg darkened; footer "Est. 2015" → sand-200; footer body text white/70
- [x] Footer h4 → h3 (heading order)
- [x] "Learn More" → "About Tampa / St. Petersburg / New Port Richey"
- [x] Fabricated testimonials removed from homepage → new TrustBand (real facts: est. 2015, 3 locations, 24/7, same-day). TestimonialCarousel component kept for when David supplies real quotes.

### Phase D — Conversion tracking ✅ scaffolded 2026-07-23
- [x] `components/Analytics.tsx` — gtag loads when `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GOOGLE_ADS_ID` env vars are set (no-op until then)
- [x] Global tel:/sms: click listener → `phone_click` / `sms_click` events (covers every phone link site-wide)
- [x] `generate_lead` event on referral wizard + contact form success (`lib/tracking.ts`)
- [x] MobileBottomBar: Call is now the highlighted cell
- [ ] **Needs Devon/David**: GA4 ID + Google Ads ID → set env vars in Vercel, then create the Ads conversion actions from `generate_lead` / `phone_click`

### Blocked on owner (carry-over)
- Tampa + New Port Richey street addresses, real photos, real testimonials, GA4/Google Ads account IDs, LegitScript certification status (required for addiction-services ads)

## Review (2026-07-23)

**Verified**: `tsc --noEmit` clean; `next build` succeeds (18 routes incl. sitemap/robots/icons/OG image); Lighthouse mobile now **100/100/100 (SEO / Accessibility / Best Practices)** on audited pages (was 91/94/100 with 3 failures).

**Files changed**: layout.tsx (metadata + Org schema + Analytics), page.tsx (FAQ schema, TrustBand), all 9 page files (page-hero + canonicals), HeroSection (rewrite), new TrustBand/Analytics/tracking/schema/robots/sitemap, Button/CalloutBanner/Footer/MobileBottomBar/LocationCards/ContactPanel (contrast + CTA), forms (lead events), tailwind (terra-700), globals.css (page-hero, fade-up), images regenerated. Deleted: SEOSection, hero-bg.png.

**Deployed to production 2026-07-23** (https://a-new-beginning-chi.vercel.app, commits 5e1e32c + 1f2cf89).

## Round 2 (2026-07-23, owner call): ads on hold, deploy now ✅
- Ads/GA4 on hold (owner decision) — Analytics stays env-gated, activates whenever IDs are added
- Real photos/testimonials on hold — TestimonialCarousel still parked
- [x] Interactive map on /locations — tabbed Google Maps embed; St. Pete shows street address, Tampa/NPR city-level (resident privacy)
- [x] Location pages deepened: exterior photo + unique "Sober Living in {City}, Florida" content section each (county, program rules, private-pay/MAT facts)
- [x] AI imagery via Higgsfield Nano Banana Pro (user's unlimited plan): 3 exteriors + bedroom/living room/kitchen, compressed to ~300-680KB JPEGs in public/
- [x] Our Homes photo gallery; location cards site-wide got photo headers
- [x] Deployed both rounds to Vercel production

---

## Round 3 (2026-12-04): Design review from Jim — approved, Phases 1–3 done

Source: Jim's 4-part design review. Fact-checked against the code and knowledge-base.md first.

**Corrections to the review**
- Hero image is 1024×1024 (not 384×384) — still too small/square for a 1440-wide hero, so the fix stands.
- Card/gallery images are already 1600×893; "475×265" is the *rendered* size. No change needed there.

**Will NOT do (conflicts with owner facts)**
- FARR / NARR badges — knowledge base says NOT FARR-certified, do not advertise.
- "Starting at $X/wk" on cards — owner rule: never quote prices.
- Discharge-note upload on referral form — PHI over a web form → GHL is a HIPAA / 42 CFR Part 2 risk. (Urgency selector is fine.)

### Phase 1 — Highest-impact fixes
- [x] New hero image: `public/hero-home.jpg` (Nano Banana Pro 2K via Higgsfield web, Unlimited toggle on; 1400×1738, 1.1MB). Old hero-bg.jpg kept — still used by LocalBusiness schema
- [x] Hero → editorial split layout (copy + CTAs on olive/sand left, framed photo right); stacks on mobile
- [x] Mobile fold: photo hidden <640px, chips end at 670px vs bar at 747px (375×812)
- [x] InfoCardsGrid: cards stretch to equal height (`h-full flex flex-col`)
- [x] LocationCards: uniform button labels ("View Home" / "Refer Here"), pinned to card bottom

### Phase 2 — Refinement
- [x] One radius system: cards 12px, buttons 8px, subtle warm 1px border (tailwind + Button/InfoCards/LocationCards)
- [x] Header: tree emblem + text wordmark, drop "Home" nav link, height 80px, backdrop blur on scroll
- [x] Replace faded logo stamp above "How Placement Works" / "Admissions Process" with small tracked eyebrow label
- [x] h2: weight 600, tracking -0.025em, line-height 1.12
- [x] What We Offer → 2×2 grid with line icons; Who We Help → tabbed selector (Treatment Centers / Hospitals & ERs / Case Managers / Families) using only facts we have (same-day by 8 PM, private pay, transport, direct line)
- [x] CalloutBanner: swap corner circles for a subtle botanical line motif

### Phase 3 — Motion & UX
- [x] Card hover lift + image zoom (200–300ms ease), FAQ smooth height/chevron, 12px fade-up reveals
- [x] /our-homes: click-to-expand lightbox with room labels
- [x] Location card tags from facts we have: "Same-Day Placement", "MAT-Friendly", "6-Month Program" (+ Men's/Women's once David confirms)
- [x] /for-referrers: role-tile icons + check state, progress bar, reassurance line ("~1 hr response · Confidential"), urgency select (Same-day by 8 PM / Upcoming discharge)

### Phase 4 — Trust (blocked on David)
- [ ] Testimonials: TestimonialCarousel is ready — needs 2–3 real quotes with consent
- [ ] Men's vs Women's per location — which home is which?

### Verify
- [x] `tsc` + `next build` clean, desktop + 390px mobile screenshots, Lighthouse still 100 a11y/SEO

**Phase 1 review**: HeroSection rewritten (split layout, sand bg, offset terra frame, no dark overlay). InfoCardsGrid + LocationCards wrappers get h-full → all cards in a row match (253/202/544px); location buttons all one line at the same position. tsc + next build clean.

**Phase 2 review**: Buttons `rounded-lg` (8px); InfoCards, LocationCards, hero photo `rounded-xl` (12px) with `border-sand-200/70`. Header: logo emblem + Sora "A New Beginning / SOBER LIVING" wordmark, fixed 80px, "Home" removed from top nav (footer keeps it), `bg-white/80 backdrop-blur-md` once scrolled. `.eyebrow` class replaces the logo stamp in ProcessSteps (home "Three Simple Steps", admissions "Getting Started"). `.section-title` → 600 / -0.025em / `!leading-[1.12]` (the `!` is needed — `lg:text-5xl` otherwise resets line-height to 1). What We Offer → 2×2 with new `LineIcon` line icons (icon key in constants). Who We Help → new `WhoWeHelpTabs` (ARIA tabs, arrow keys) with KB-only facts. CalloutBanner → white/15 leafy branch SVG in two corners. Verified 1440 + 375 (no horizontal overflow); tsc + next build clean.

**Copy pass (2026-12-04)**: Removed every em dash from visible copy, page titles, schema names, and aria-labels (23 spots), replaced with periods, commas, colons, or "·". Only the server-side console.error keeps one. Built HTML scanned: 0 dashes.

**Phase 3 review**: Reveals now 12px (AnimatedSection). Cards (InfoCards, LocationCards, Card hover) lift 4px on hover, 300ms ease-out, `motion-safe:` so reduced-motion users get no movement; location photo zoom 500ms → 300ms. FAQ items: rounded bordered cards, focus ring, 250ms height ease, chevron rotates. /our-homes: new `HomeGallery` (native `<dialog>`: Esc, backdrop click, ←/→ keys, focus on close, room label + "2 / 3"). Location cards: `PROGRAM_TAGS` (Same-Day Placement / MAT-Friendly / 6-Month Program). Referral wizard: role tiles with icons + check badge + `aria-pressed`, progress bar ("Step X of 3"), reassurance line, urgency options relabeled (values unchanged so GHL tags stay `timeframe-immediate` etc.), visible error + phone fallback when a submit fails.
**Bug fixed along the way**: the wizard sent `city` but /api/lead reads `preferredLocation`, so the preferred home never reached GHL; organization was dropped too. Wizard now sends `preferredLocation`, API adds `Organization:` to the note. Verified with fetch intercepted (no real lead sent). tsc + next build clean.

---

# Restyle live site to Grok's "Fertiva-style" redesign (planned 2026-12-06)

**Goal:** Give the live Next.js site the look of Grok's draft (`~/Desktop/anb-redesign/a-new-beginning-redesign/site/index.html`, preview at https://anb-redesign.vercel.app, Paper file "A New Beginning – Redesign (Fertiva-style)") **without** losing what the live site already does.

**Approach:** Restyle the existing components in place. Do not replace the site with Grok's one-page HTML. Use Grok's file only as the visual reference (colors, type, spacing, section patterns); all copy keeps coming from `lib/constants` + knowledge-base facts.

## Keep exactly as-is (do not touch)
- All 11 routes (home, for-referrers, admissions, contact, our-homes, locations + 3 location pages, privacy)
- `app/api/lead/route.ts`, `ContactForm`, `ReferralFastTrackWizard` logic and field names (GHL tags/notes depend on them). Styling only.
- Schema (Organization, LocalBusiness, FAQPage), metadata, canonical URLs, `Analytics`
- Indexing: do **not** bring over Grok's `noindex`
- Owner rules: no prices, no FARR/NARR, no invented stats/testimonials, no em dashes in copy

## Decisions needed from Devon before starting
- [x] **Hero:** Grok uses a full-bleed rounded photo hero with white headline. Jim approved the current *split* hero on 2026-12-04. **Decided 2026-12-06 (Devon): use Grok's full-bleed photo hero.**
- [x] **Body font:** Grok uses Plus Jakarta Sans; live uses Inter. **Decided 2026-12-06: switch to Plus Jakarta Sans.**
- [x] **Radius:** Grok uses 20px cards + fully round pill buttons; live standard is 12px cards / 8px buttons (Round 3). **Decided 2026-12-06: adopt Grok's 20px cards + pill buttons.**

## Phase 1 — Design tokens (one place, every page inherits)
- [x] `tailwind.config.ts` + `globals.css`: add Grok palette (cream `#faf6ef`, ivory `#f1ebdf`, forest `#2a3423`/`#33402b`, sage tint `#dfe6d6`, ink `#1f2419`; terra `#8a5f3d` already exists). Keep old token names so nothing breaks.
- [x] Page background → cream; `.section-title` → Sora 300/400, tighter tracking (Grok style)
- [x] `.eyebrow` → white pill label (Grok style)
- [x] Radius + font per decisions above
- [x] `Button`: pill variants (terra solid, white, ghost)

## Phase 2 — Shared layout
- [x] `Header`: floating white pill nav with "Refer Now" pill CTA (keep current links, phone, mobile menu)
- [x] `Footer`: dark forest, 4 columns + "Get Help Now" card, giant faint wordmark at bottom
- [x] `MobileBottomBar`: restyle to the floating white pill bar (Call / Text / Refer), same links

## Phase 3 — Homepage sections (restyle existing components, reuse constants)
- [x] `HeroSection` per hero decision (tag pills + "Since 2015" chip either way)
- [x] New `AboutStatement`: big muted statement + 2 stat cards (2015, 3 locations) + 2 house photos
- [x] Partners strip (Windmoor, North Tampa Behavioral) as text pills
- [x] `InfoCardsGrid` "What We Offer" → numbered accordion (01–04), first open, photo + bullets
- [x] `LocationCards` → Grok card style (county pin, chips, ticks, View Home / Refer Here). Keep links to the real location pages.
- [x] `ProcessSteps` → step accordion beside photo + "8 PM" glass badge
- [x] New `WhyTrust` section: photo + 4 icon rows (reuse `LineIcon`)
- [x] `WhoWeHelpTabs` → dark forest left panel + tabs card
- [x] `TrustBand` → dark forest stats band (2015 · 3 · 24/7 · Same Day)
- [x] `FAQAccordion` → side column + "Still have questions?" sage card
- [x] `CalloutBanner` → terra info card + marquee strip (CSS only, respects reduced motion)

## Phase 4 — Inner pages
- [x] Apply the same tokens/components to for-referrers, admissions, contact, our-homes, locations (+3), privacy. Mostly automatic from Phases 1–2; fix anything that looks off.
- [x] Referral wizard + contact form: restyle inputs/cards only (Grok form card look)

## Verify (before anything goes live)
- [x] `tsc` + `next build` clean
- [x] Deploy as a **Vercel preview** (not production) and send Devon the link
- [x] Desktop 1440 + mobile 390 screenshots of every page; no horizontal scroll
- [ ] Submit one test referral on the preview (marked test) → confirm it lands in GHL, then delete it
- [ ] Lighthouse a11y/SEO still 100
- [ ] Only after Devon approves the preview: push to `main` / production

## Not in scope
- New copy, new facts, testimonials, pricing, new pages
- Grok's static `index.html` itself (stays a reference at anb-redesign.vercel.app)

## Review (2026-12-06)
**Branch:** `redesign-fertiva` (commit 2d86016). Not pushed to GitHub, not merged to `main`, production untouched.
**Preview:** https://a-new-beginning-j7a8172dc-letstalk-codes-projects.vercel.app (Vercel preview, needs Vercel login to view)

What changed:
- Tokens: new colors (cream, ink, muted, sage-100, forest 600/800, terra 400/800). `sand-100` now = ivory `#F1EBDF`, `forest-900` = `#2A3423`, `olive-700` = `#4F5148`, so inner pages picked up the new palette automatically. Body font Plus Jakarta Sans (`--font-jakarta`). `rounded-card` = 20px. Buttons are pills with new `light` / `outline-light` variants; old variant names still work.
- `muted` text is `#7D7264` (Grok's `#A59A8C` failed contrast on cream).
- Layout: floating pill header, dark forest footer with Get Help card + giant wordmark, floating pill mobile bar.
- Homepage order: Hero → About statement + partners → What We Offer accordion → Locations → Placement steps → Why Trust → Who We Help → stats band → FAQ → callout → marquee.
- New: `AboutStatement`, `WhyTrust`, `BenefitsMarquee`. `InfoCardsGrid` is now the numbered accordion (only used on home). `WHAT_WE_OFFER` items got an `image` field.
- Inner pages: h1/h2 lighter weight + ink color; hero gradients end on cream. Forms: only input/option styling (bg cream, 10px/12px radius). No logic, field names or API changes.
- All copy reused from constants or existing page copy (curfew, testing, MAT, no move-in fee, partners). County pins on location cards are plain geography. No new prices, stats or testimonials; no em dashes.

Checked:
- `tsc` and `next build` clean. No console errors.
- Every page at 390px: no horizontal scroll. Desktop 1440 and mobile homepage screenshots look right.

Not done / for Devon:
- Test referral into GHL skipped: form logic is unchanged, and preview may not have the GHL env vars. Do one test after approval if wanted.
- Lighthouse not run on this pass.
- To go live after approval: merge `redesign-fertiva` into `main` and push (or `vercel deploy --prod`).
