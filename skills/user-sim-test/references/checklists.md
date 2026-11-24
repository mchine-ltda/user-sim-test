# Checklists

Use the block for the product type plus the shared blocks. Only check what applies,
and list what you skipped and why in the evidence appendix.

## Shared — every product

**Clarity**
- Headline says who it's for and the outcome (not a slogan).
- The offer is the same on every page (no "websites" here, "websites + automations" there).
- Numbers and counts match what is shown.
- No placeholders visible: "soon", lorem ipsum, TODO, sample data shown as real.

**Trust & proof**
- Real work/customers, or honest labelling when it's concept/demo work.
- Who is behind it: names, faces, location, company details.
- Professional contact (own-domain email, not a free mailbox) and working social links.
- Reviews/testimonials real, or clearly absent rather than fake.

**Conversion**
- One clear primary action, repeated at the moments of highest intent (after proof,
  at the end of case studies/modals, on mobile in a sticky bar).
- A lower-commitment alternative to the main action (email, short form).
- Goal page shows the widget/form without scrolling past decoration, on mobile too.
- The persona's pre-purchase questions (what they get, how it works, who does it) are
  answered somewhere. Price only where the market shows it (SaaS, shops, fixed-scope
  trades); never for custom-scope agency work.

**Functionality**
- Every internal and outbound link loads (probe.sh). Showcased work must load.
- No console errors, no failed requests.
- Modals: open, scroll, Escape closes, focus returns, close button labelled.
- Forms: labels, required markers, inline validation, sensible errors (don't submit on prod).
- Useful 404 with a way back.

**Mobile**
- No horizontal scroll; tap targets ≥ 44px; text ≥ 16px for body.
- Fixed bars don't cover content; embeds don't explode in height.
- The main CTA reachable without scrolling back to the top.

**Accessibility (quick)**
- One h1, logical heading order, `lang` set, skip link.
- Images have alt; icon buttons have names.
- Visible focus; dialogs are real dialogs; reduced-motion respected.
- Spot-check contrast on small/muted text and on accent buttons.

**Performance (indicative)**
- LCP (target < 2.5s), total transfer on first load, number of videos/heavy media.
- Images sized and in modern formats; no layout shift on load.

**SEO / sharing / hygiene**
- Title + meta description per page; canonical; OG image works.
- robots/noindex: intentional? (staging yes, launch no) — flag either way.
- sitemap.xml lists only live pages; old URLs redirect.
- Security headers present (HSTS at least).

**Legal / privacy (EU/UK defaults)**
- Privacy policy exists AND is linked from every page or at least where data is collected.
- Cookie banner only if non-essential cookies are set; embeds (booking, video, maps)
  may set third-party cookies — check the privacy text covers them.
- Business identity (legal name, registered address/number) where a buyer expects it.
- Using real third-party brands in demos/concepts: clearly labelled, ideally permissioned.

## Agency / portfolio / service business
- Proof: at least one real client result, or honest "concept" labels plus a reason to trust.
- Each case study ends with a CTA.
- How a project is scoped and started (discovery call, brief, what happens after).
  No published prices is the norm for custom-scope agencies: don't flag it or suggest one.
- Fixed-scope trades only (barber, groomer, roofer): a price list or range helps.
- Process + timeline in 3-5 steps; who does the work.
- Booking flow: calendar loads, time zone right, slots visible, form fields minimal.

## SaaS / web app
- Value in one line; product screenshot/video above the fold.
- Pricing page: plans, limits, what happens at the limit, annual vs monthly, VAT.
- Sign-up: fields, SSO options, email verification, password rules shown upfront.
- Onboarding: empty states explain next step; sample data; time to first value.
- Settings, billing, export, delete account, help/docs, status page.
- Error states: offline, slow network, validation, permission denied.

## E-commerce
- Search, filters, sorting; product page with price, stock, delivery date, returns.
- Cart persists; totals include shipping/VAT before payment step.
- Guest checkout; payment options; trust badges real.

## Mobile app
- Store listing matches the app; onboarding skippable; permission prompts explained
  before the system dialog; works offline or says so; dark mode; dynamic type.

## CLI / developer tool
- README install works verbatim on a clean shell; `--help` is useful; errors say what to
  do next; exit codes; uninstall path; versioning/changelog.
