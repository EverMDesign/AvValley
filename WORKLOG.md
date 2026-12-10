# AvValley — Work Log

A running log of work sessions, changes, and decisions for this project.

---

## 2026-09-15 — 09:35

AvValley SEO meta title, H1, and service area audit and updates

**Files:** src/pages/index.astro, src/pages/mobile-stage-rental.astro, src/pages/rent-projector.astro, src/pages/purchase-projector.astro, src/pages/projection-mapping.astro, src/pages/silent-disco-rentals.astro, src/pages/outdoor-movie-rentals.astro

**Status:** ✅ Complete

---

## 2026-12-03 — 06:40

Google Business Profile update and website match to GBP (commit 6ca7b54, pushed to main, Vercel deploy succeeded)

**Google Business Profile (done in Google, confirmed saved):**
- Description replaced (613/750 characters)
- Categories added: Party equipment rental service, Event technology service (primary stays Audiovisual equipment rental service)
- Website set to https://www.avvalley.com/; appointment link https://www.avvalley.com/#quote
- Service area: Phoenix, Mesa, Tempe, Chandler, Gilbert, Scottsdale, San Tan Valley, Peoria, Glendale, Litchfield Park (ZIP codes removed)
- 8 custom services with descriptions added (Google says publishing can take up to 1 day)
- Review replies submitted to Alex Peckett-Lumsden and Doug Robertson II (were pending Google review); Jordan already had one

**Website (confirmed live at www.avvalley.com):**
- Homepage: new title, eyebrow and H1 "Audiovisual Equipment Rental in Phoenix, Mesa & San Tan Valley"; intro and city pills/FAQ now include Peoria and Glendale; services grid now 8 cards (Mobile Stage, LED Wall, Custom Event AV Packages, Projector Rental, Projector Sales, Projection Mapping, Outdoor Movie, Silent Disco)
- Silent disco page: title and H1 "Silent Disco Rentals in Phoenix, Mesa & San Tan Valley"
- Header: menu renamed "Silent Disco Rentals" and "Outdoor Movie Rentals"; mobile menu now shows below 1280px
- Footer: Facebook link, Instagram/LinkedIn icons removed, Projector Rental link added, all 10 cities listed, © 2026
- "Write a Google Review" button on homepage reviews section and link in footer (confirmed live on homepage and silent disco page)
- Schema (src/lib/schemas.ts): www URLs, Facebook sameAs, Google Maps hasMap, Peoria and Glendale, added services

**Not confirmed:** visual check of the new review button and footer link; the 8 GBP services appearing publicly.

**Open:** client answers needed (hours, "AV Valley" vs "AvValley", attributes, photos, permission to quote reviews, Instagram handle, extra delivery cities); Privacy/Terms pages still link to #; quote form lacks projector/projection mapping/silent disco options; docs/gbp-optimization-checklist.md is not committed.

**Files:** src/pages/index.astro, src/pages/silent-disco-rentals.astro, src/components/Header.astro, src/components/Footer.astro, src/lib/schemas.ts

**Status:** ✅ Complete (site live; GBP services pending Google publish)

---

## 2026-12-03 — 08:32

Built Privacy Policy and Terms and Conditions pages, linked in footer and forms

- New pages: /privacy and /terms (legal name "AV Valley", 633 W 3rd St, Tempe, AZ 85281). Privacy includes a text-message section naming EverReach and the carrier non-sharing statement.
- Terms use placeholder business policies set by the client request: deposits non-refundable, no refunds, weather/safety and site-access rules, liability capped at amount paid, Arizona law with Maricopa County venue. Not reviewed by an attorney.
- Footer Privacy/Terms links now point to the pages; both added to public/sitemap.xml
- All 8 quote forms (homepage and 7 service forms): consent label now covers phone, email and text (through EverReach), links Privacy and Terms, removed "kept secure" promise
- Research and draft copy saved to docs/privacy-and-terms-research.md

**Open:** consent checkbox is still one required box that includes texts; carrier (10DLC) registration usually wants a separate unchecked SMS opt-in. Deposit amount and cancellation terms are placeholders until the client sets real ones. Legal pages not reviewed by an attorney.

**Files:** src/pages/privacy.astro, src/pages/terms.astro, src/components/Footer.astro, src/components/forms/*, src/pages/index.astro, public/sitemap.xml, docs/privacy-and-terms-research.md

**Status:** ✅ Complete

---

## 2026-12-10 — 14:10

Homepage SEO pass, LED wall and AV package pages, Service Areas section

- Homepage: own meta description, hero image loads first, lazy-loaded below-fold images, better alt text, "Areas We Serve" city links, LED wall and AV package cards now link to their pages
- New pages: /led-wall-rental, /event-av-packages, /service-areas (archive), /service-areas/{phoenix,mesa,tempe,chandler,gilbert,scottsdale,peoria,glendale}
- City copy drawn from docs/Service Areas/*.md (research from 2026-12-10); unverified facts, fees and noise limits left out of public copy
- Shared: src/lib/service-areas-data.ts, FaqAccordion and RevealScript components, schema functions (Service, Breadcrumb, FAQ) in src/lib/schemas.ts, StageRentalForm now takes heading/button/interest props
- Nav: "Stage & AV" dropdown and "Service Areas" link; footer links repointed; sitemap updated (new URLs with lastmod)
- No street address is published anywhere new (hidden on the Google Business Profile)

**Open:** LED wall page has no specs (pixel pitch, sizes, brightness, weather rating, power, price range) until Michael supplies them; the note is an HTML comment in src/pages/led-wall-rental.astro. Privacy and Terms still show the Tempe street address. Research gaps (Peoria permits, several noise rules, chamber contacts) are listed in each research doc. Real event photos still needed to replace stock images. Not committed or deployed.

**Files:** src/pages/index.astro, src/pages/led-wall-rental.astro, src/pages/event-av-packages.astro, src/pages/service-areas/*, src/lib/service-areas-data.ts, src/lib/schemas.ts, src/components/{Header,Footer,FaqAccordion,RevealScript}.astro, src/components/forms/StageRentalForm.astro, public/sitemap.xml, docs/business-profile.md, docs/Service Areas/*

**Status:** ✅ Built locally (astro build passes); awaiting review
