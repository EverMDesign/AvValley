# AvValley — Privacy Policy & Terms and Conditions Research

Prepared 2026-12-03 for building `/privacy` and `/terms`. This is research and draft copy, **not legal advice**. Have the client (and ideally an Arizona attorney) review before launch, especially the rental terms in Part 3.

---

## 1. What the site actually does (the policy must match this)

A privacy policy has to describe real practice. A policy that says something the site doesn't do can be treated as deceptive by the FTC. Findings from the code:

| Practice | Where | What the policy must say |
|---|---|---|
| Quote forms collect name, organization, email, phone, event date, location, event type, attendance, equipment needs and free-text details | `src/components/forms/*`, `src/pages/api/submit-form.ts` | List these categories of information |
| Form data is sent to **GoHighLevel** (CRM) through `src/lib/ghl-client.ts` | `/api/submit-form` | Name the CRM as a service provider that stores leads |
| **GoHighLevel tracking script** loads on every page (`link.avvalley.com/js/external-tracking.js`) | `BaseLayout.astro` | Disclose visit tracking / analytics; mention cookies |
| **Google Fonts** (`fonts.googleapis.com`) and **Phosphor Icons** (`unpkg.com`) load from third parties | `BaseLayout.astro` | Third-party resources receive the visitor's IP address |
| Required consent checkbox on every form: "I consent to AvValley contacting me regarding this quote request. Your information is kept secure" | all forms | See SMS note below. Wording differs between forms |
| Phone and email contact, Facebook link, Google Business Profile link, Google review link | footer | Mention social and Google links lead to sites with their own policies |
| No payment processing, no accounts, no newsletter signup, no Google Analytics, no cookie banner found in the code | whole site | Say the site does not take payments online. Don't claim features it lacks |

**Things to confirm with the client** (we can't answer from the code): whether AvValley sends **text messages** from GoHighLevel, whether quotes/contracts/payments are handled through GHL or another tool, whether they add Google Analytics or ad pixels later, and whether photos of customers/events are used in marketing.

**Form wording problems to fix when we build the pages:**
- Footer links to Privacy/Terms are `#` today.
- Some forms say "according to our privacy policy" with no link. The stage rental forms say only "Your information is kept secure." Link the policy in every form label and drop "is kept secure" (an absolute promise nobody can guarantee; say "we use reasonable safeguards").
- Consent says "contacting me" but never mentions **calls or texts**. If GHL sends SMS, see section 2.

---

## 2. Legal landscape (what is actually required)

**Arizona**
- Arizona has **no comprehensive consumer privacy law** and no statute that requires a website privacy policy or dictates its content ([Arizona privacy law explainer](https://app.unpkg.com/open-agreements@0.10.2/files/skills/legal-explainers/data-privacy-law-explainer/content/arizona.md), [Securiti: Arizona](https://securiti.ai/privacy-laws/us/arizona/)). Two 2026 bills (SB 1790, SB 1815) appear on azleg.gov; I could not confirm their status. Check [azleg.gov](https://www.azleg.gov) before launch.
- Arizona's **data breach notification law** applies to any business that owns or maintains unencrypted personal information ([AZ Attorney General FAQ](https://www.azag.gov/consumer/data-breach/faq)). Low risk here (no payment data stored), but the policy should include a breach clause.

**Federal**
- The FTC can act on deceptive privacy claims under Section 5 of the FTC Act. This is the main reason the policy must be accurate.
- **Children:** the site is B2B/event oriented. State that it is not directed to children under 13 (COPPA).

**California and other states**
- State laws like CCPA apply by revenue and data-volume thresholds. A small Arizona rental company almost certainly falls below them, so we do **not** need a full CCPA section. A short "your choices" section (access, correction, deletion on request) is cheap and covers it. I did not verify current CCPA thresholds in this research.

**Text messages (SMS), only if AvValley texts leads**
Carrier registration (A2P 10DLC) reviews the website. Vendor guides (Twilio, Zoho, Aircall, Dialpad, Revenue.io, Customer.io) consistently say the privacy policy must:
- be publicly accessible, and
- state that **mobile information and opt-in consent are not shared with third parties or affiliates for marketing or promotional purposes**. Sharing with service providers that help deliver messages is allowed, but conditional wording like "with partners if you consent" gets campaigns rejected.
- Opt-in checkboxes must be **unchecked by default** and consent cannot be bundled with other terms.
These are vendor guides, not the CTIA text; verify against the current GHL/Twilio registration docs. TCPA consent rules are a separate legal question for the client's attorney.

---

## 3. Terms — what equipment/event rental companies include

Common sections across rental companies (Home Depot, Sunbelt, Atlas Copco, Yancey Rents, Eventeny and others reviewed; I did not read every document in full):

1. Damage, loss and theft — renter responsible beyond normal wear
2. Deposits and what can be deducted
3. Cancellation and rescheduling fees
4. Late return fees
5. Insurance requirements
6. Limitation of liability and indemnification
7. Governing law and venue

**Two kinds of terms, handled differently:**
- **Website Terms** (the `/terms` page): short. Covers use of the site, no-warranty on information, pricing on the site being estimates, intellectual property, links, limitation of liability, governing law.
- **Rental Terms** (the actual agreement): site-specific rules for stage and AV rentals. These belong in the **signed rental agreement/quote** (the mobile stage page already says "Finalize the rental agreement"). Recommendation: the `/terms` page covers the website and gives a **summary** of rental terms, with the signed agreement controlling.

**Arizona points for liability clauses** (research, not advice)
- *1800 Ocotillo v. WLB Group* (Ariz. 2008): the Arizona Supreme Court held a liability-limitation clause was not contrary to public policy. That case involved a design-professional contract, not event rentals.
- Courts may decline to enforce caps for fraud, intentional torts, recklessness or public-interest activities ([JD Supra summary](https://jdsupra.com/legalnews/exceptions-to-the-enforceability-of-89154)). So the draft says "to the extent permitted by law."
- I found no Arizona authority on weather-cancellation or stage-specific clauses. An attorney should review those.
- A sample Arizona party-rental form caps liability at the rental fees paid and picks Arizona law and county venue. We can use that structure, not their text.

---

## 4. Recommended page structure

### `/privacy` — Privacy Policy
1. Who we are and contact details
2. Information we collect (form fields, automatic data, cookies)
3. How we use it (quotes, scheduling, follow-up, site improvement, legal)
4. SMS/text messaging (only if used; includes the non-sharing statement)
5. Who we share it with (CRM/hosting providers; never sold; not shared for marketing)
6. Cookies and tracking technologies
7. Third-party links (Google, Facebook)
8. Data retention
9. Security and breach notification
10. Your choices (access, correct, delete, opt out of texts/emails)
11. Children
12. Changes to this policy
13. Contact

### `/terms` — Terms and Conditions
1. Acceptance of terms
2. About the site (information only, not an offer)
3. Quotes and pricing (estimates; final price in signed agreement; "approximately $3,000 to $4,000" on the stage page is an estimate)
4. Rentals governed by the rental agreement (summary of deposits, site access, damage, cancellation, weather)
5. Service area and site requirements (delivery area, surface, clearance, power)
6. Customer responsibilities and safe use
7. Intellectual property (logo, photos, copy)
8. Third-party links and reviews
9. Disclaimer of warranties
10. Limitation of liability (to the extent permitted by law)
11. Indemnification
12. Governing law and venue (Arizona, Maricopa County)
13. Changes, severability, contact

### Build notes
- Routes: `/privacy` and `/terms` (matches the site standard in the parent CLAUDE.md). Both use `BaseLayout`.
- Add to footer (currently `#`) and to the sitemap.
- Content page layout: `max-w-3xl`, brand tokens only, effective date at top, anchor-linked table of contents on mobile.
- Link the privacy policy from every form's consent label, and unify the label text.
- Add `noindex`? **No.** Carrier registration and Google want them public and crawlable.

---

## 5. Draft copy (ready to adapt)

Placeholders in `[brackets]` need client answers. Don't publish with brackets left in.

### 5.1 Privacy Policy

**AvValley Privacy Policy**
Effective date: [date]

**1. Who we are.** AvValley ("AvValley," "we," "us") provides outdoor stage and audiovisual equipment rental for events in Phoenix, Arizona and surrounding communities. This policy explains how we collect and use information on avvalley.com. Contact: info@avvalley.com, 480-567-4215, [mailing address / legal business name].

**2. Information we collect.**
- *Information you give us:* when you request a quote or contact us, your name, organization, email address, phone number, event date, event location, event type, expected attendance, equipment needs and any details you add.
- *Information collected automatically:* IP address, browser and device type, pages visited, referring page and similar usage data, collected through cookies and similar technologies.
We do not process payments on this website and do not ask for payment card numbers in our forms.

**3. How we use information.** To respond to quote requests, schedule and deliver rentals, communicate about your event, keep records, improve the website and our services, protect against fraud and misuse, and meet legal obligations.

**4. Text messages.** [Include only if we text customers.] If you provide your mobile number and agree, we may send text messages about your quote or event. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. **No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.** Information may be shared with service providers that help us deliver messages, and this does not include text messaging originator opt-in data and consent.

**5. How we share information.** We do not sell your personal information. We share it only with service providers that help us run the business, such as our customer relationship management and website hosting providers, and when required by law or to protect rights and safety. These providers may use the information only to provide services to us.

**6. Cookies and tracking.** We use cookies and tracking scripts to understand how visitors use the site and to follow up on inquiries. Our site also loads fonts and icons from third parties (Google Fonts and Phosphor Icons), which receive your IP address when your browser requests them. You can block or delete cookies in your browser settings.

**7. Third-party links.** Our site links to Facebook and Google, including our Google Business Profile and review page. Those sites have their own privacy policies.

**8. Retention.** We keep inquiry and event records as long as needed to provide services, keep business records and meet legal obligations, [e.g., up to X years], then delete or anonymize them.

**9. Security.** We use reasonable administrative and technical safeguards. No method of transmission or storage is completely secure, so we cannot guarantee absolute security. If a breach affects your information we will notify you as required by Arizona law.

**10. Your choices.** You may ask us to access, correct or delete your information, or to stop contacting you, by emailing info@avvalley.com. We will respond within a reasonable time and may need to verify your identity. Unsubscribe from marketing emails through the link in any message.

**11. Children.** This site is not directed to children under 13 and we do not knowingly collect their information.

**12. Changes.** We may update this policy. The effective date above shows the latest version.

**13. Contact.** info@avvalley.com · 480-567-4215 · [address]

### 5.2 Terms and Conditions

**AvValley Terms and Conditions**
Effective date: [date]

**1. Acceptance.** By using avvalley.com you agree to these terms. If you don't agree, please don't use the site.

**2. Information only.** The site describes our services in general. Descriptions, photos, specifications and availability are not an offer or a guarantee. Equipment shown may differ from what is supplied.

**3. Quotes and pricing.** Prices on the site are estimates. A quote is not a booking. A rental is confirmed only when you sign our rental agreement [and pay the required deposit]. Final pricing depends on location, delivery distance, setup requirements, duration and equipment.

**4. Rental agreement controls.** Rentals are governed by the rental agreement we provide. If these terms and the rental agreement conflict, the rental agreement controls. In summary, the agreement covers:
- *Deposit and payment:* [amount / schedule]
- *Site access and setup:* the customer must provide a suitable, accessible area, surface and [power]. We review the site before confirming and may decline or reschedule if conditions are unsafe.
- *Care of equipment:* the customer is responsible for equipment during the rental period and for loss or damage beyond normal wear.
- *Cancellation and rescheduling:* [terms / fees].
- *Weather and safety:* we may delay, modify or stop use of a stage or equipment for high wind, lightning, rain or other unsafe conditions. [Refund/credit policy.]
- *Insurance:* [requirements, if any].

**5. Use of equipment.** Equipment must be used as instructed, by authorized people, and not altered or moved by anyone other than our crew. Customers are responsible for the safe conduct of their event and attendees.

**6. Intellectual property.** The logo, text, photographs and design of this site belong to AvValley or its licensors. You may not copy or reuse them without written permission.

**7. Links and reviews.** We link to third-party sites and are not responsible for their content. [If we quote customer reviews: Reviews shown are shared with the reviewer's permission.]

**8. Disclaimer.** The site and its content are provided "as is" without warranties of any kind, to the extent permitted by law.

**9. Limitation of liability.** To the extent permitted by law, AvValley is not liable for indirect, incidental or consequential damages arising from use of the site. For rentals, our total liability is limited as stated in the rental agreement [attorney to confirm; common approach is a cap at the rental fees paid]. Nothing here limits liability that cannot be limited by law.

**10. Indemnification.** [Attorney to draft. Customer indemnifies AvValley for claims arising from the customer's event, misuse of equipment or breach of the agreement, to the extent permitted by law.]

**11. Governing law.** Arizona law governs. Disputes will be brought in the courts of [Maricopa County], Arizona.

**12. Changes and contact.** We may update these terms; the effective date shows the latest version. Questions: info@avvalley.com · 480-567-4215.

---

## 6. Questions for the client before we publish

1. Legal business name, entity type and mailing address (for both pages).
2. Brand spelling: "AvValley" or "AV Valley" (the pages must match everywhere).
3. Do you text customers from GoHighLevel? If yes, we add the SMS section and an SMS-specific opt-in checkbox on forms.
4. Deposit amount and timing, cancellation/rescheduling fees, and the weather policy.
5. Do you require customers to carry insurance, and do you carry your own liability coverage?
6. Who is responsible for power, permits and site access for stage rentals?
7. Do you have a signed rental agreement already? If so we should read it and align `/terms`.
8. Do you plan to use Google Analytics, ad pixels or email newsletters later? (Each changes the policy.)
9. How long do you keep customer records?
10. Do you use customer photos or reviews in marketing, and with what permission?

## 7. Next steps

1. Client answers the questions above.
2. Fill the bracketed placeholders and send the drafts for attorney review.
3. Build `/privacy` and `/terms` (Astro, `BaseLayout`, brand tokens), wire footer and form links, update the sitemap, add to the worklog.
4. Update form consent labels (link the policy, mention calls/texts if applicable).

## Sources

- [Arizona privacy law explainer (open-agreements)](https://app.unpkg.com/open-agreements@0.10.2/files/skills/legal-explainers/data-privacy-law-explainer/content/arizona.md)
- [Securiti: Arizona privacy laws](https://securiti.ai/privacy-laws/us/arizona/)
- [Arizona Attorney General: data breach FAQ](https://www.azag.gov/consumer/data-breach/faq)
- [Arizona Legislature bills SB 1790](https://www.azleg.gov/legtext/57leg/2r/bills/sb1790p.htm) and [SB 1815](https://www.azleg.gov/legtext/57leg/2r/bills/sb1815p.htm)
- [Twilio error 30932: privacy policy must disclose third-party sharing](https://www.twilio.com/docs/api/errors/30932)
- [Zoho: 10DLC privacy policy requirements](https://help.zoho.com/portal/en/kb/zoho-voice/10dlc/articles/10dlc-privacy-policy)
- [Customer.io: update your privacy policy for SMS](https://docs.customer.io/journeys/channels/sms/registration/your-privacy-policy/)
- [Dialpad: A2P privacy policy and terms recommendations](https://help.dialpad.com/docs/a2p-privacy-policy-and-terms-of-service-recommendations)
- [1800 Ocotillo LLC v. WLB Group (Ariz. 2008)](https://supreme.justia.com/cases/arizona/supreme-court/2008/cv080057pr-1.html)
- [JD Supra: exceptions to enforceability of limitation of liability clauses](https://jdsupra.com/legalnews/exceptions-to-the-enforceability-of-89154)
- Rental terms examples: [Sunbelt Rentals](https://www.sunbeltrentals.com/legal/terms-and-conditions/ca/), [Atlas Copco USA](https://shopit.atlascopco.com/content/dam/atlas-copco/construction-technique/specialty-rental/documents/terms-and-conditions/usa/ACR-USA-EN-General-Terms-and-Conditions.pdf), [Eventeny](https://product.eventeny.com/rental-terms), [Yancey Rents](https://rent.cat.com/yanceybros/en_US/resources/standard-power-rental-terms---conditions.html)
