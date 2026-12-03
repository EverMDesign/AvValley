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
