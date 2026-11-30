# The Nobomi Foundation website

The first website for the Nobomi Foundation (Tsakane, Ekurhuleni), founded in 2022 by Hon. Dr Nobomi Tshongweni.

- Research behind it: [`reports/Nobomi Foundation website research.md`](reports/Nobomi%20Foundation%20website%20research.md), with source notes in `research_notes/`.
- Pages: Home, Our story, The work, Get involved, Privacy notice.

## Run it

```bash
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # static site in dist/, deployable to any static host
```

`dist/` uses relative paths, so it works on Vercel, Netlify, GitHub Pages or a plain web server.

## Design

**Concept: growth marks.** Families mark a child's height in pencil on a doorframe. The founder was born "no longer than a ruler", and the foundation's history is told as dated pencil marks, from this year down to the floor.

- **Type:** Ojuju (display and interface; a variable "afro-grotesque" by Nigerian designer Chisaokwu Joboson) and Newsreader (reading text). Both are self-hosted through Fontsource. The idea that type grows heavier carries through the site: the hero letters, "Nobomi", the founder's quote and the footer gain weight.
- **Colour:**
  - Pale institutional wall green `#e6ebe3`
  - Graphite `#232527`
  - Marigold wall `#d4a95f`, sampled from the hero photograph
  - School-jersey green `#0e4a38`
  - Bloom pink `#e07a9a`, used only for iziMbali Zethu
- **Imagery:**
  - One art-directed still life of school shoes. It is AI-generated, an object only, and shows no people.
  - Painted "walls" lettered like East Rand shop signs stand in for programme photographs.
  - No beneficiary faces are shown, in keeping with the foundation's own practice of blurring vulnerable children.
- **Motion:**
  - GSAP 3.15 with ScrollTrigger, and Lenis for smooth scrolling.
  - The ruler rail on the left edge rises from 30 cm to 170 cm as you read.
  - Cross-document view transitions between pages.
  - With "reduce motion" switched on, every animation is turned off and Lenis is not started.

## Before launch: needs the foundation's input

| Item | Where | Status |
| --- | --- | --- |
| NPO certificate for **311-590 NPO** | footer (all pages) | Taken from the foundation's Instagram bio. Not checked against the DSD register. |
| Banking details for EFT | `give.html`, commented-out `<dl class="bank">` block | Not published anywhere. Uncomment and fill in. |
| Online giving (PayFast, SnapScan or Zapper) | `give.html`, "Give money" section | Not set up. The button currently asks for details on WhatsApp. |
| Is 071 495 1834 on WhatsApp? | header, footer, `give.html` | The number is public. WhatsApp use is assumed. |
| Founder portrait | `about.html`, `.portrait` (see the HTML comment) | Ochre frame with initials until a photo is supplied. |
| Programme photographs | `work.html`, each `.wall` figure | Painted signs stand in. Swap in `<img>` with the `wall--photo` class. Get consent for any images of minors. |
| Wording of the honorary doctorate | `about.html` | Says "an honorary doctorate, conferred in 2024". Confirm the institution and wording. |
| Section 18A or PBO status | not mentioned on the site | Only add tax-certificate wording once SARS approval is confirmed. |
| Beneficiary testimonials | none used | None found publicly. Collect them with consent. |
| Partner logos | `index.html`, "Carried together" | Listed as text. Logos need each partner's permission. |
| School-shoes photograph | `public/images/shoes-*` | AI-generated still life used as an art-direction stand-in. Replace with the foundation's own photography when available. |
