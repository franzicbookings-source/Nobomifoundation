# The Nobomi Foundation website

The first website for the Nobomi Foundation, a non-profit in Tsakane, Ekurhuleni, founded in 2022 by Hon. Dr Nobomi Tshongweni.

- **Live preview:** https://nobomi-foundation.vercel.app
- **Research behind it:** [`reports/Nobomi Foundation website research.md`](reports/Nobomi%20Foundation%20website%20research.md), with source notes in `research_notes/`.
- **Pages:** Home, Our story, Our work, Get involved, Privacy notice, and a 404 page.

## Run it

```bash
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # static site in dist/
```

The site is built for the root of a domain (`base: '/'`), so it works as-is on Vercel or Netlify. To host it under a sub-path instead, change `base` in `vite.config.js`.

## Design

**The Nobomi Foundation has no existing website or brand guide, so none of this was supplied by the foundation.** The design below comes from researching other organisations' award-winning sites (ALNF, Ahadi Foundation, charity: water, Malala Fund, Obama Foundation, Ubuntu Pathways, Gift of the Givers and others) and extracting craft moves from them — never copying a layout — then inventing an original concept from facts specific to Nobomi. The full citation trail, site by site, is in [`reports/Nobomi Foundation website research.md`](reports/Nobomi%20Foundation%20website%20research.md) under "Award juries reward clarity, content and one signature idea" and "South African sites"; raw notes are in `research_notes/`.

**Concept: growth marks.** Families mark a child's height in pencil on a doorframe. The founder was born "no longer than a ruler", and the foundation's history is told as dated pencil marks, from this year down to the floor. This idea is original to this build, not taken from any reference site — see "Why the concept fits the evidence" in the research report.

- **Type:**
  - Ojuju is the display and interface face. It's a variable "afro-grotesque" by Nigerian designer Chisaokwu Joboson.
  - Newsreader is the reading face.
  - Both are self-hosted, and the two main files are preloaded. Text gains weight as it grows: the hero letters, "Nobomi", the counters and the footer.
- **Colour:**
  - Pale school-corridor green `#e6ebe3`
  - Graphite `#232527`
  - Marigold wall `#d4a95f`
  - School-jersey green `#0e4a38`
  - Bloom pink `#e07a9a`, used for iziMbali Zethu only
- **Signature moments:**
  - **First-visit intro:** a ruler counts to 30 cm, her length at birth, before the hero appears.
  - **Ruler rail:** a ruler down the left edge rises from 30 cm to 170 cm as you read.
  - **The founder in a doorway:** her portrait sits in a doorframe with a pencil mark at 30 cm.
  - **Counters:** the numbers gain weight as they climb.
  - **Doorframe snapshots:** taped photos sit beside the growth marks.
  - **Work list previews:** a photo follows the pointer.
  - **Page transitions:** a school-jersey green veil passes between pages.
- **Accessibility:**
  - The site passes axe-core checks against WCAG 2.2 AA plus best practices, on every page.
  - With "reduce motion" switched on, every animation and smooth scrolling stops.
  - There's a skip link, visible focus, and real headings and lists throughout.
- **Performance:**
  - The home page is about 500–590 KB in total.
  - Layout shift is 0.001 or less.
  - Images are WebP with `srcset`, and long cache headers come from `vercel.json`.

## Voice: how the site speaks

Every word on the site is written as the foundation speaking for itself. Keep it that way when adding copy.

- **We and our.** The foundation speaks in the first person plural: "we hand over", "our clothing bank". The founder is "our founder" or "Dr Nobomi Tshongweni" (use "Hon. Dr" once per page, at most).
- **The foundation's own phrases come first.** Its channels already have a voice. Reuse it:
  - "One child, one family, one school at a time."
  - "No child walks to school barefoot."
  - "Together, we'll help our flowers bloom."
  - "Raising a nation of good men."
  - "Exposure is empowerment. Access is not charity; access is justice."
  - "Awareness is where change begins."
  - "One home, one garden."
- **No news framing.** Never attribute our words to a newspaper ("speaking to…", "as she puts it", "reported"). The founder's quotes are credited to her by name only. Our own statements are written as statements, not quoted back with a date.
- **Media is something we thank, not something we quote.** The "In the media" list describes each feature in our words and links to it.
- **Warm, plain, local.** Short sentences, sentence case, and isiZulu or isiXhosa where we would naturally use it, translated once: Asambe siyofunda, iziMbali Zethu, uk'bambisana, siyabonga.
- **Facts stay exact.** Numbers, dates and partners come from the foundation's own records. If a figure is uncertain, use the wording the foundation used (for example "under 100 children").

## Photographs and logos: permission needed before official launch

The photographs come from public press coverage of the foundation and its founder. Captions are written in the foundation’s own voice, and the sources are credited in one line in the footer of every page. They show what the site looks like with real imagery. Before the foundation launches officially, it should either get permission from each publisher or swap in its own originals. The originals will also be sharper: most press copies are only 800 px wide.

| Image | Used on | Source |
| --- | --- | --- |
| `founder-portrait-*` (purple dress) | Home, Get involved | African Reporter, 10 Aug 2024 |
| `founder-summit-*` (emerald dress, seated) | Our story hero | Apples Bite, 27 May 2024 |
| `founder-gown-*`, `founder-senate-*` | Our story gallery | African Reporter, 22 May 2024 |
| `founder-speaker-*` (red dress) | Our story | Afri-Masterclass speaker announcement, 2026 |
| `founder-parcels-*` | Home, Our story, Our work | African Reporter, 22 May 2024 |
| `shoes-handover-*` | Home, Our work | African Reporter, 22 May 2024 (learners' faces are hidden behind their shoe bags) |
| `garden-dig-*`, `garden-joy-*` | Home, Our story, Our work | African Reporter, 29 Jul 2024 |
| `shoes-*` (still life on a yellow wall) | Home hero, share image | AI-generated stand-in, an object only |

Each partner logo was traced from that partner's own website or Wikimedia into a single-colour SVG in `public/images/logos/`:

- **Logo wall and programme pages:** Bathu, Primestars, Ster-Kinekor, Nu Metro, MTN and Coca-Cola.
- **Press mentions:** SABC, African Reporter and TimesLIVE.
- **Programme mark:** What About The Boys, a Primestars campaign.

Logos are trademarks, so confirm with each partner that they're happy to be shown.

## Still needed from the foundation

| Item | Where | Status |
| --- | --- | --- |
| NPO certificate for **311-590 NPO** | footer (all pages) | Taken from the foundation's Instagram bio. Not checked against the DSD register. |
| Banking details for EFT | `give.html`, commented-out `<dl class="bank">` block | Not published anywhere. Uncomment and fill in. |
| Online giving (PayFast, SnapScan or Zapper) | `give.html`, "Give money" | Not set up. The button asks for banking details on WhatsApp. |
| Is 071 495 1834 on WhatsApp? | header, footer, `give.html` | The number is public. WhatsApp use is assumed. |
| Wording of the honorary doctorate | `about.html` | Says "an honorary doctorate, conferred in 2024". Confirm the institution and wording. |
| Section 18A or PBO status | not mentioned on the site | Only add tax-certificate wording once SARS approval is confirmed. |
| Beneficiary testimonials | none used | None found publicly. Collect them with consent. |
| Photos for iziMbali Zethu, the winter drive and Let's Talk About It | `work.html`, painted `.wall` figures | Painted signs stand in for now. |

## Helper scripts

- `node scripts/make-social-images.cjs` regenerates `public/og.jpg` (the link preview) and `public/apple-touch-icon.png`.
- `scripts/logos.py` holds the logo list (labels, aspect ratios and optically balanced heights) used to write the logo markup.
