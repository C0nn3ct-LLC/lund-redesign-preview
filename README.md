# Lund — Sample Redesigned Homepage (Connect LLC design preview)

Built 8 Dec 2026 for Lund's website redesign RFP (proposals due Jan 4 2027, ~$20,000 budget).
Live demo: GitHub Pages (see parent agent's report for the URL).

## What it is

A single-page static preview of what lundvt.org's homepage could look like after a redesign.
It is NOT the full 40-page rebuild — it is the demo Connect LLC shows Lund's team
(Eric Bronson, Yvonne Lockerby, Natasha Payton) to make the case for the full proposal.

## Files

- `index.html` — homepage markup (semantic, accessible)
- `styles.css` — single stylesheet, mobile-first, no framework
- `script.js` — mobile nav, working on-page search, contact-form preview

## Sections

1. Utility bar — service line + toll-free / local phone
2. Sticky header — LUND wordmark, audience-first nav, working search, Donate button
3. Hero — "Strengthening families. Helping children thrive." + stat strip
4. "How can we help?" — audience pathways (parents, referral partners, donors, adoptees/birth families)
5. Mission — "Lund strengthens families so children can thrive." + wrap-around model
6. Three divisions — Adoption / Clinical Treatment Services / Parent Child Center Services
7. Programs & services — six program cards (Adoption, Early Childhood Education, Residential
   Treatment, Outpatient Treatment, Screening & Assessment, Family Support Services)
8. Impact — four stats, real facts only
9. Ways to Give — one-time, monthly, corporate, planned giving + mail/phone details
10. Contact — real address/phones + preview contact form (front-end only, submits nothing)
11. Footer — address, phones, EIN, preview credit line

## RFP requirements demonstrated in the sample

- Findability (the RFP's #1 pain point): audience pathways + a WORKING site search that
  indexes the page's programs and pages.
- Audience-first navigation (RFP 5.2): clear paths for families, referral partners, donors.
- WCAG 2.1 AA intent: semantic landmarks, skip link, focus-visible styles, aria labels,
  contrast-checked palette, reduced-motion support.
- Responsive: mobile nav, stacked grids, readable on a phone.
- No vendor lock-in: plain HTML/CSS/JS — any firm can maintain it; the full build would be
  WordPress (Lund's current CMS) so staff can update it themselves.

## Facts used — all verified from lundvt.org or the RFP (8 Dec 2026)

- Mission: "Lund strengthens families so children can thrive."
- Tagline: "Strengthening families. Helping children thrive."
- "Lund offers hope and opportunity to families through education, treatment, family support,
  and adoption."
- "The overarching goal of Lund's programs is that every child grows up in a safe, secure,
  and loving family."
- "Our programs wrap around families to meet them where they are and stay with them during
  their whole parenting journey."
- Helping Vermonters since 1890 / "For over 135 years"
- "Our programs help approximately 5,400 people each year across Vermont."
- Adoption: full-service agency; infant + older children; life-long support; counseling for
  pregnant women and birth fathers; services for adoptees, adoptive families, birth parents.
- "Vermont's oldest and largest private adoption agency." (lundvt.org / Form 990)
- Project Family: finding homes for Vermont's waiting children, in partnership with the State.
- Early Childhood Education Program: 5 STAR rated, children aged six weeks to five years.
- Residential Treatment: substance use disorder + mental health for pregnant and birthing
  parents; "the only place in Vermont where parents can receive residential treatment while
  living with their children."
- Outpatient Treatment: in person in South Burlington and via telehealth across Vermont.
- Screening & Assessment: parental substance abuse screening where child welfare is a concern.
- Family Support Services: parenting education, developmental screenings, case management,
  counseling for incarcerated mothers and their children/caregivers, supervised visitation.
- Address: 50 Joy Drive, South Burlington, VT 05403; PO Box 4009, Burlington, VT 05406.
- Phones: Toll-free 800-639-1741; Telephone 802-864-7467; Fax 802-864-1619.
- 501(c)(3), donations tax-deductible; EIN 03-0179434; legal name Lund Family Center, Inc.
- Ways to Give: one-time, recurring monthly/bimonthly, corporate giving (Emily Hecker,
  emilyh@lundvt.org), planned giving, gifts of stock; mail to Development Office, 50 Joy
  Drive; phone (802) 864-7467; development@lundvt.org.
- RFP: ~40 pages, 40 blog posts, 80 images; WCAG 2.1 Level AA; budget ~$20,000;
  proposals due Jan 4 2027, 10:00 a.m. ET.

## Deliberately NOT invented

- No invented stats, testimonials, awards, or "years of experience" beyond "since 1890".
- No photos: all visuals are CSS/SVG (no copyrighted or stock imagery).
- Brand colours: Lund's exact brand palette was not published on their site, so the preview
  uses a warm pine/gold/cream palette that fits a Vermont family nonprofit. Confirm against
  Lund's brand guide in discovery and swap the CSS variables.
- Donate button links to lundvt.org/ways-to-give (verified live page); the live donation form
  is Lund's Blackbaud embed and stays theirs.
- The contact form is a front-end preview only and says so on the page.

## Before this sample goes to Lund

- Pulkit: review the live link and approve the look + the "Design preview prepared by
  Connect LLC" footer credit line.
- Confirm the donate link (lundvt.org/ways-to-give) is the one Lund wants visitors to use.
- The sample is a homepage only. The formal RFP proposal PDF is still required by
  Jan 4 2027 and needs Pulkit's price + 2 references.
