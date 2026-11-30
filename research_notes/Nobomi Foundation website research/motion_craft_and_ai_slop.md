# Motion craft, interaction and typography for an award-level nonprofit site, and the "AI slop" patterns to avoid

Scope: (a) what Awwwards juries reward and how the motion/interaction techniques are built in 2024–2026 (GSAP 3.13+, SplitText, Lenis, Flip, View Transitions, CSS scroll-driven animations, WebGL), with performance and accessibility practice; (b) an evidence-backed list of design patterns that critics say make a site read as AI-generated or templated; (c) art-directed typography and free distinctive typefaces suited to a warm, human, South African community brand (Nobomi Foundation). Research date: 30 Nov 2026.

---

## 1. What do Awwwards juries score, and what do recent nonprofit/editorial Site of the Day winners have in common?

### Takeaway
Awwwards scores Design 40%, Usability 30%, Creativity 20%, Content 10%. A separate developer jury then grades Semantics/SEO, Animations/Transitions, Accessibility, WPO (web performance), Responsive Design and Markup, and gives a Developer Award only above 7/10. Winning SOTD scores cluster around 7.3–7.7. Motion-heavy winners usually lose most points on Usability. The one recent charity SOTD found here (ALNF, March 2025) scored best on Content (7.88) and Usability (7.6), with very large, protest-slogan typography as its main move.

### Cited Findings
- **Weighting:** "Design: 40% points / Usability: 30% points / Creativity: 20% points / Content: 10% points." — [Awwwards Evaluation System](https://www.awwwards.com/about-evaluation/)
- **Voting mechanics:** each site goes to at least 18 jury members, and "the 3 jury scores furthest from the average are automatically eliminated". Voting lasts 5 days. Honorable Mentions go to sites "scored 6.5 or more from the jury". — [Awwwards Evaluation System](https://www.awwwards.com/about-evaluation/)
- **Developer Award:** "All SOTD winning sites are sent to the developer jury to be meticulously evaluated according to the Developer Guidelines, if the site is scored higher than a 7 it will be given a Developer Award." Site of the Month: "The eight highest-scoring sites each month are nominated". — [Awwwards Evaluation System](https://www.awwwards.com/about-evaluation/)
- **Developer jury sub-criteria** shown on SOTD pages: Semantics / SEO, Animations / Transitions, Accessibility, WPO, Responsive Design, Markup / Meta-data. — [Awwwards: Delay SOTD](https://www.awwwards.com/sites/delay-1); [Awwwards: ALNF SOTD](https://www.awwwards.com/sites/alnf)
- **Sample SOTD score profiles** (in each case Usability is the lowest or near-lowest sub-score):
  - Outreach: 7.39 overall (Design 7.61, Usability 6.89, Creativity 7.67, Content 7.42). — [Awwwards: Outreach](https://www.awwwards.com/sites/outreach)
  - Gemini by Lusion, a WebGL experience: 7.71 overall (Design 7.86, Usability 7.16, Creativity 8.21, Content 7.75). — [Awwwards: Gemini](https://www.awwwards.com/sites/gemini)
  - Beings: 7.38 overall (Design 7.57, Usability 6.96, Creativity 7.55, Content 7.5). — [Awwwards: Beings](https://www.awwwards.com/sites/beings)
  - Raad: 7.28 overall (Usability 7.13). — [Awwwards: Raad](https://www.awwwards.com/sites/raad)
- **Charity SOTD: ALNF (Australian Literacy & Numeracy Foundation)**
  - SOTD on 7 March 2025, scoring 7.55 (Design 7.46, Usability 7.6, Creativity 7.48, Content 7.88).
  - Developer score 6.96, so no Developer Award. Dev sub-scores: Semantics/SEO 6.80, Animations/Transitions 6.80, Accessibility 7.20, WPO 7.00, Responsive 7.20, Markup 6.80.
  - Tags: "Big Background Images, Gallery, Interaction Design". Studio: NIGHTJAR. The site also appears in Awwwards' WebGL collection.
  - Sources: [Awwwards: ALNF](https://www.awwwards.com/sites/alnf); [search result listing the WebGL collection](https://www.awwwards.com/sites/alnf)
- **ALNF design approach and outcomes, per its studio:**
  - Direction: "bright, bold and impossible to ignore"; a "central theme of protest - the idea of large, powerful slogans to fight for what's right"; "big, bold, lettering" by typographer Kris Andrew Small. The script was "re-worked … into short, powerful statements that no longer needed to be read and comprehended linearly". Animation was used to make "the type leap from the screen and really worked to emphasise key moments".
  - Reported outcomes: "18% increase in database subscriptions", "11% increase in new donors", "2025 Webby Awards, Honoree", "2025 Awwwards, Finalist - Site Of The Month".
  - Caveat: the case study covers a wider campaign (a mission video and a festival activation), so not all of these outcomes can be credited to the website.
  - Source: [Nightjar: ALNF case study](https://nightjar.co/work/alnf)
- **Other nonprofit reference:** Awwwards' own "NonProfit Websites" collection surfaced RadiatingHope® (Honorable Mention, 6 March 2025, Won Agency). — [Awwwards NonProfit collection](https://www.awwwards.com/awwwards/collections/nonprofit-websites/)
- **Recent GSAP-built interaction archetypes** (the kind seen on SOTD sites), catalogued by Codrops:
  - "Cinematic 3D Scroll Experiences with GSAP" (19 Nov 2025)
  - "Three JS and FLIP on Scroll" (12 Aug 2025)
  - "ScrollTrigger Image Zoom" (12 May 2025)
  - "AutoSplit with ScrollTrigger" (19 Apr 2025)
  - "GSAP ScrollTrigger Consecutive Scrub Flips"
  - "On Scroll Clipped Sections"
  - "Scroll-Driven SVG Map Animation with GSAP"
  - "Async Page Transitions"
  - "Image comparison on scroll"
  - "Infinite Scrolling Cards … (continuous snap)"
  - Sources: [Codrops Creative Hub: GSAP highlights](https://tympanus.net/codrops/hub/gsap-highlights/); [Codrops Hub: demos by GSAP](https://tympanus.net/codrops/hub/author/gsap/); [Codrops Creative Hub](https://tympanus.net/codrops/hub/)

### Inferences
- **Usability (30%) is where motion-heavy sites lose points.** It is consistently the weakest sub-score in the samples above. A nonprofit site that keeps native scrolling, readable text and obvious donation paths, and still has one or two signature motion moments, can compete on Usability and Content, where most showcase sites are weak. That is roughly ALNF's profile.
- **Content (10%) is undervalued by most entrants.** ALNF's highest score was Content. Real stories, real photographs and specific copy from the Nobomi community are a scoring advantage as well as an ethical one.
- **Large, slogan-scale typography that carries the mission** (ALNF's "protest" idea) is a proven nonprofit SOTD pattern. It is more defensible for an NPO than a heavy WebGL showpiece.
- **To earn the Developer Award (>7)**, the build must also be strong on semantics, accessibility and performance. ALNF missed it by 0.04, largely on Semantics, Animations and Markup (6.8 each).

### Gaps
- I could not pull a full list of 2025–2026 nonprofit SOTD winners. Awwwards' collection page returned only one item through the scraper, so the "what winners have in common" claim rests on ALNF plus general SOTD score profiles.
- The SOTD dates for Outreach, Gemini, Beings and Raad were not captured.
- The Awwwards Developer Guidelines document (a Google Doc linked from the evaluation page) was not fetched.
- No technology-stack breakdown (e.g. GSAP vs. Webflow vs. custom WebGL) was available for ALNF.

---

## 2. Implementation specifics: GSAP 3.13+ (SplitText, ScrollTrigger, Flip), Lenis, CSS scroll-driven animations and View Transitions in late 2026

### Takeaway
- **GSAP is entirely free, bonus plugins included** (since 3.13, thanks to Webflow). The docs now load gsap@3.15.0. The SplitText rewrite adds built-in masking and `autoSplit` for responsive line reveals.
- **Lenis wiring is three lines.** It still has real limitations: Safari frame caps, iframes, scroll-snap and nested scrollers.
- **CSS scroll-driven animations became Baseline Newly available** on 27 Oct 2026, when Firefox 159 shipped them.
- **Same-document View Transitions are Baseline** as of Firefox 144. Cross-document View Transitions work in Chromium and Safari 18.2+, but Firefox support was still described as partial in 2026.

### Cited Findings
**GSAP licensing and versions**
- "Thanks to Webflow GSAP is now 100% FREE including ALL of the bonus plugins like SplitText, MorphSVG, and all the others that were exclusively available to Club GSAP members." — [GSAP 3.13 release notes](https://gsap.com/blog/3-13/)
- SplitText was rewritten for 3.13: "50% smaller, 14 new features!", including "Masking - Wrap characters, words or lines with an extra clipping element for easy mask/reveal effects." — [GSAP 3.13 release notes](https://gsap.com/blog/3-13/); [Webflow: GSAP becomes free](https://webflow.com/blog/gsap-becomes-free)
- The official SplitText docs demo loads `gsap@3.15.0/dist/gsap.min.js` and `gsap@3.15.0/dist/SplitText.min.js`, so 3.15.0 is the current version referenced in the docs. — [GSAP SplitText docs](https://gsap.com/docs/v3/Plugins/SplitText/)

**SplitText masked line reveal (official pattern)**
- `autoSplit: true` "uses a 'loadingdone' event listener on document.fonts as well as a ResizeObserver" to re-split when fonts load or the container resizes. — [Webflow: Adventures in text splitting](https://webflow.com/blog/gsap-splittext-rewrite)
- The official masked-lines demo:
  ```js
  gsap.registerPlugin(SplitText);
  document.fonts.ready.then(() => {
    gsap.set(".split", { opacity: 1 });
    SplitText.create(".split", {
      type: "words,lines",
      linesClass: "line",
      autoSplit: true,
      mask: "lines",
      onSplit: (self) => gsap.from(self.lines, {
        duration: 0.6, yPercent: 100, opacity: 0, stagger: 0.1, ease: "expo.out",
      }), // returning the animation lets SplitText revert/re-create it on re-split
    });
  });
  ```
  Source: [GSAP SplitText docs](https://gsap.com/docs/v3/Plugins/SplitText/)
- The docs explain the responsive pattern: "autoSplit is used to Split the text automatically when the text element resizes. We are then using the onSplit callback to revert the old animation, then on the new Split, creating a new animation with the progress preserved." — [GSAP SplitText docs](https://gsap.com/docs/v3/Plugins/SplitText/)
- The docs' Tips & Limitations section recommends `font-kerning: none; text-rendering: optimizeSpeed;` on split text. — [GSAP SplitText docs](https://gsap.com/docs/v3/Plugins/SplitText/)

**Lenis with ScrollTrigger (from the Lenis README)**
- The README wiring, verbatim:
  ```js
  const lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);
  ```
  Source: [Lenis README](https://github.com/darkroomengineering/lenis)
- Defaults: `duration` 1.2 ("Useless if lerp defined"), `lerp` 0.1, `smoothWheel` true, and `syncTouch` false ("can be unstable on iOS<16"). The latest release is v1.3.29 (26 Nov 2026). — [Lenis README](https://github.com/darkroomengineering/lenis)
- Limitations listed in the README:
  - "no support for CSS scroll-snap, you must use (lenis/snap)"
  - "capped to 60fps on Safari … and 30fps on low power mode"
  - "smooth scroll will stop working over iframe since they don't forward wheel events"
  - "position fixed seems to lag on MacOS Safari pre-M1"
  - "nested scroll containers require proper configuration"
  - Source: [Lenis README](https://github.com/darkroomengineering/lenis)

**CSS scroll-driven animations (`animation-timeline: scroll()` / `view()`)**
- Firefox 159 enabled scroll-driven animations; "With support in Chrome, Safari, and now Firefox 159, scroll-driven animations" became Baseline Newly available. — [web.dev: New to the web platform in October 2026](https://web.dev/blog/web-platform-10-2026)
- Release timeline: Chrome and Edge shipped in version 115, Safari in Safari 26, and Firefox 159 turned it on by default in October 2026. — [swrice: CSS Scroll-Driven Animations (2026)](https://swrice.com/css-scroll-driven-animations/)
- "Firefox 159 turned them on by default on October 27, 2026 … MDN lists both animation-timeline and animation-range as Baseline 2026." — [dev.to: CSS Scroll Timelines Are Baseline](https://dev.to/iamprincejkc/stop-listening-to-scroll-for-progress-bars-css-scroll-timelines-are-baseline-1kcg)
- A safe-shipping pattern that combines a reduced-motion guard with feature detection:
  ```css
  @keyframes fade-up { from { opacity: 0; translate: 0 2rem; } }
  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      .reveal { animation: fade-up linear both;
                animation-timeline: view();
                animation-range: entry 0% cover 30%; }
    }
  }
  ```
  The JS equivalent uses `new ScrollTimeline({ source: document.documentElement, axis: 'block' })` / `ViewTimeline` through the Web Animations API. — [trade-assistance: Scroll-Driven Animations Are Baseline](https://trade-assistance.com/blog/scroll-driven-animations-baseline-firefox-159-replace-scroll-listeners/)
- Named timelines (`scroll-timeline: --gallery x;` on a horizontal scroller plus `animation-timeline: --gallery` on an indicator) drive horizontal-gallery progress indicators without JS. — [swrice](https://swrice.com/css-scroll-driven-animations/)

**View Transitions API**
- Firefox 144 shipped support that makes same-document view transitions Baseline Newly available. — [web.dev: Same-document view transitions are Baseline Newly available](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)
- Conflicting source: another 2026 article says same-document support arrived in "Firefox 138+". web.dev (Google's primary platform blog) gives 144; prefer web.dev. — [raselhossain.dev](https://raselhossain.dev/blog/view-transitions-api-in-2026-smooth-page-animations-without-a-javascript-library)
- "As of 2026, cross-document view transitions are supported in Chromium-based browsers and Safari 18.2+." The old `<meta name="view-transition" content="same-origin">` opt-in is deprecated. — [CSS-Tricks: Cross-Document View Transitions gotchas](https://css-tricks.com/cross-document-view-transitions-part-1/)
- "View Transitions cross document is finally usable in production for Chromium and Safari users in May 2026. Firefox is still partial." — [r/webdev thread, May 2026](https://www.reddit.com/r/webdev/comments/1t0xx0u/view_transitions_cross_document_is_finally/)

**Clip-path image reveals, Flip and WebGL references**
- Codrops tutorial "Animated Product Grid Preview with GSAP & Clip-Path" (27 May 2025, Gwen Bogaert):
  - It animates `clip-path` with a GSAP `fromTo`, from clipped to fully revealed.
  - It recalculates the clip percentages on resize so the shape aligns to the grid.
  - It notes clip-path animation "is also supported in CSS animations".
  - Source: [Codrops: Animated Product Grid Preview](https://tympanus.net/codrops/2025/05/27/animated-product-grid-preview-with-gsap-clip-path/)
- GSAP's official CodePens collected on Codrops cover the patterns most often seen on award sites: "ScrollTrigger Image Zoom", "GSAP ScrollTrigger Consecutive Scrub Flips", "Three JS and FLIP on Scroll", "Scroll-based image sequence", "Image comparison on scroll" and "ScrollTrigger Lateral Pin Indicator". — [Codrops Hub: demos by GSAP](https://tympanus.net/codrops/hub/author/gsap/)

### Inferences
**Implementation notes (author synthesis; verify against current docs before shipping):**
- **One motion system.** Use GSAP plus ScrollTrigger for anything scrubbed, pinned or sequenced. Use CSS `animation-timeline: view()` only for low-stakes progressive enhancements (progress bars, subtle parallax) behind `@supports` and a reduced-motion guard. Running both on the same element invites conflicts.
- **Lenis is optional.** If used, leave `syncTouch` at its default `false` so phones keep native momentum scrolling. Disable it entirely when `prefers-reduced-motion: reduce` matches. Add `data-lenis-prevent` (a documented Lenis attribute; not quoted in the scrape above) to modals and nested scroll areas.
- **Horizontal-scroll galleries:** the standard GSAP approach is a pinned section with a `gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: "none", scrollTrigger: { pin: true, scrub: 1, end: () => "+=" + track.scrollWidth, invalidateOnRefresh: true } })` tween. Nested reveals inside it use `containerAnimation`. Given NN/g's evidence (Q3), restrict this to desktop through `gsap.matchMedia` and render a native swipeable `overflow-x: auto` row with scroll-snap on mobile.
- **Image clip-path reveal:** `gsap.fromTo(img, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "expo.out", scrollTrigger: { trigger: img, start: "top 80%" } })`. Pair it with a slight counter-scale on the inner `<img>` (1.15 → 1) for the "window opening" feel.
- **Number counters:** tween a proxy object (`{ val: 0 }`) and write `Math.round` into the element `onUpdate`. Render the final number in the HTML so screen readers and no-JS users get the real figure. Only count up figures that are real and sourced (see Q4: unsourced stat strips are a tell).
- **Page transitions:** use the native cross-document View Transitions API (`@view-transition { navigation: auto; }`) as progressive enhancement. It is supported in Chromium and Safari 18.2+, and Firefox users simply get a normal navigation. This is lighter than a Barba/SPA router.
- **Flip:** use for layout changes such as filtering a programme or story grid or expanding a card into a detail view, where it shows what changed. This matches the "motion that answers a person's action" principle in Q4.

### Gaps
- Cursor and magnetic-button implementation guidance: I did not fetch a source specific to 2025–2026.
- Marquee implementation: I did not fetch one either. For the accessibility caveats on both, see Q3/Q4.
- I did not fetch documentation for OGL (the lightweight WebGL library) or a 2025–2026 shader tutorial, so no sourced claims about OGL are made here.
- Whether SplitText 3.13+ adds `aria-label`/`aria-hidden` handling automatically was not confirmed in the pages fetched. Check the SplitText docs ("aria" option) before relying on it.
- Firefox's exact cross-document View Transitions status as of late November 2026 is unconfirmed. The latest source found (May 2026) says "partial".
- The Lenis npm package name and the recommended `lenis.css` import were not captured verbatim in this scrape.

---

## 3. Accessibility and performance for heavy-motion sites (reduced motion, focus, LCP, scroll-jacking, mobile)

### Takeaway
- **Reduced motion:** use `gsap.matchMedia()` with a `reduceMotion` condition so every animation and ScrollTrigger reverts automatically.
- **LCP:** never hide the hero image or headline behind an `opacity: 0` entrance, which wastes hundreds of milliseconds. Preload the hero image with `fetchpriority="high"`.
- **Scroll-jacking:** NN/g's research says it disorients most users, is worse on mobile, and should be short, below the fold, vertical only and text-light.

### Cited Findings
**Reduced motion through `gsap.matchMedia()`**
- `gsap.matchMedia()` runs setup code only while a media query matches. "When it no longer matches, all the GSAP animations and ScrollTriggers created during that function's execution get reverted automatically." — [GSAP docs: gsap.matchMedia()](https://gsap.com/docs/v3/GSAP/gsap.matchMedia())
- The official conditional pattern:
  ```js
  let mm = gsap.matchMedia();
  mm.add({
    isDesktop: `(min-width: ${breakPoint}px)`,
    isMobile: `(max-width: ${breakPoint - 1}px)`,
    reduceMotion: "(prefers-reduced-motion: reduce)",
  }, (context) => {
    let { isDesktop, isMobile, reduceMotion } = context.conditions;
    gsap.to(".box", {
      rotation: isDesktop ? 360 : 180,
      duration: reduceMotion ? 0 : 2, // skip to the end if prefers-reduced-motion
    });
    return () => { /* custom cleanup only; context.revert() is automatic */ };
  });
  ```
  Source: [GSAP docs: gsap.matchMedia()](https://gsap.com/docs/v3/GSAP/gsap.matchMedia())

**Scroll-jacking (Nielsen Norman Group, "Scrolljacking 101")**
- Definition: scrolljacking "changes the speed and, sometimes, the direction of scrolling on a web page." Findings:
  - "The majority of our study participants were at least mildly disoriented by scrolljacking."
  - Long scrolljacks led users to sometimes interpret them "as a bug".
  - "Task-oriented users did not have nearly as much patience for scrolljacking."
  - "Altered Scrolling Rate and Direction + Changing Text = Worst Usability."
  - "Scrolljacking Is Worse on Mobile."
  - "Our research findings tell us that scrolljacking leads to more user pain than benefits."
  - Source: [NN/g: Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/)
- NN/g's rules for using it anyway:
  - "progressively disclose valuable information"
  - "Include Nonscrolljack Sections on the Page"
  - "Avoid Changing the Scroll Direction" (horizontal scrolljacks left one participant unable to get back up the page)
  - "Limit the Amount of Text In Scrolljacks"
  - "Avoid Scrolljacking on Mobile"
  - "Use Scrolljacking Only Below the Fold"
  - Short scrolljacks (BBC News) let users keep their orientation.
  - Source: [NN/g: Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/)

**LCP and entrance animations**
- LCP counts the render time of the largest image, text block or video in the viewport. Per web.dev, elements with an opacity of 0 are not LCP candidates while invisible. — [web.dev: Largest Contentful Paint](https://web.dev/articles/lcp)
- "Hero section animations that animate opacity on headings, logos, or images when they enter the viewport. These alone can waste 650 to 900 ms of LCP time." Shopify suggests either a CSS `@keyframes` animation, "Because the animation starts at the element's first render, opacity leaves 0 on the first animated frame and the element qualifies as an LCP candidate right away", or triggering the transition `onload`. — [Shopify dev docs: Don't hide the LCP image behind animations](https://shopify.dev/docs/storefronts/themes/best-practices/performance/dont-hide-lcp-image-behind-animations)
- Shopify found an `opacity: 0` "reveal" attribute on images was delaying LCP. — [Shopify Performance blog](https://performance.shopify.com/blogs/blog/improve-largest-contentful-paint-lcp-by-removing-image-transitions)
- Preload the LCP image: `<link rel="preload" fetchpriority="high" as="image" href="/path/to/hero-image.webp" type="image/webp">`. — [web.dev: Optimize LCP](https://web.dev/articles/optimize-lcp)

**Progressive enhancement and motion restraint**
- Impeccable flags "Content stuck waiting to appear": "Content stays hidden when its entrance animation fails to run. Make it visible by default so people can still use the page if the animation fails." — [Impeccable: Slop catalogue](https://impeccable.style/slop/)
- On marquees: "Auto-scrolling text or logos make people read at the page's pace. Keep them still, or give people controls to pause and browse." — [Impeccable: Slop catalogue](https://impeccable.style/slop/)
- A widely shared anti-slop prompt includes "Keep motion restrained and purposeful. Don't animate every hover. Respect reduced-motion preferences and preserve normal scrolling. … Include keyboard focus, labeled inputs". — [Abhijay Vuyyuru, AI Action Letter #81](https://abhijayvuyyuru.substack.com/p/how-can-your-vibe-coded-website-not)

**WCAG references (canonical W3C pages, not re-fetched this session)**
- 2.2.2 Pause, Stop, Hide (Level A): auto-starting moving content that lasts more than 5 seconds and sits alongside other content needs a pause/stop/hide mechanism. This applies to marquees and auto-advancing carousels. — [W3C: Understanding SC 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- 2.3.3 Animation from Interactions (AAA): motion triggered by interaction can be disabled unless essential. — [W3C: Understanding SC 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)

**Lenis limitations relevant here**
- Safari is capped at 60fps, and at 30fps in low-power mode. Smooth scroll breaks over iframes, which matters for embedded YouTube, donation widgets and maps. — [Lenis README](https://github.com/darkroomengineering/lenis)

### Inferences
**Recommended a11y/perf baseline for the Nobomi build:**
1. **Hero:** an `<img>` with `fetchpriority="high"`, explicit width and height, and AVIF/WebP `srcset`, visible from the first paint. Do not SplitText-hide the H1 if it is the LCP element. Animate it with a CSS `@keyframes` that starts on first render, or animate only `transform`/`clip-path` on a wrapper while the text stays at opacity 1.
2. **Progressive enhancement:** default CSS shows everything. Add a `html.js` class (set inline in `<head>`) and only hide elements pre-animation under `.js`. GSAP `from()` tweens then reveal them. If JS fails, content is visible.
3. **One `gsap.matchMedia()` root** with `isDesktop`, `isMobile` and `reduceMotion` conditions. Under `reduceMotion`:
   - no Lenis
   - no pinning or scrubbing
   - no parallax
   - SplitText reveals replaced by an instant or short opacity crossfade
   - counters render final values
   - the marquee is stopped
4. **Scroll-jacking budget:** at most one pinned scrollytelling scene. Place it below the fold, keep it short with minimal text, and make it vertical on mobile (or replace it with a static stack). Never put the donate path or programme information inside a scrolljack.
5. **Focus states:** a visible, high-contrast `:focus-visible` outline in a brand colour. A custom cursor must never replace the focus indicator. Gate custom cursors and magnetic buttons behind `(hover: hover) and (pointer: fine)` so touch users get none of it.
6. **Marquee** (if used at all): provide a pause control and stop it under reduced motion (WCAG 2.2.2).
7. **iframes** (video, maps, donation forms) and Lenis: either skip Lenis or test those embeds carefully.

### Gaps
- No 2025–2026 study was found that quantifies how often heavy-motion sites fail Core Web Vitals or WCAG.
- No source was found on how Awwwards' developer jury specifically tests reduced-motion support.

---

## 4. What do designers and critics (2024–2026) identify as the telltale signs of AI-generated / "vibe-coded" websites?

### Takeaway
There is a strong, converging 2025–2026 consensus. The tells are defaults used regardless of subject:
- purple-blue gradients and glow halos
- glassmorphism
- identical rounded cards with soft shadows
- Inter everywhere
- centered heroes with pill badges
- an ALL-CAPS eyebrow over every heading
- one italic-serif or colored word per headline
- "01/02/03" numbering on non-sequences
- emoji icons and sparkles
- fake testimonials and unsourced stat strips
- the same fade-up on every section
- auto-scrolling marquees and bounce easing
- generic slogan copy with em dashes and "Not X. Y." constructions

Critically for Nobomi: the "warm" look of a cream background, high-contrast serif and terracotta accent is now itself named as an AI default. A "warm, human" brief can drift straight into it.

### Cited Findings
**Research and context**
- Academic framing: "We posit that vibe coding may accelerate design homogenization by creating a direct pathway from a model's latent biases to finished creative work, especially when the mechanisms of generation prioritize speed over distinctiveness." — [Shin et al., "Interrogating Design Homogenization in Web Vibe Coding", arXiv:2603.13036 (Mar 2026)](https://arxiv.org/abs/2603.13036); [Microsoft Research listing](https://www.microsoft.com/en-us/research/publication/interrogating-design-homogenization-in-web-vibe-coding/)
- Merriam-Webster named "slop" its 2025 word of the year (announced 15 Dec 2025). Muzli defines design slop as "output that looks finished but could belong to anyone, because every choice was a default and nobody decided anything." — [Muzli / Nishkarsh Gupta, Nov 2026](https://medium.muz.li/what-is-ai-slop-in-design-7-signs-and-how-to-fix-each-one-1db15561279e)

**Community and practitioner quotes**
- "Every vibecoded site I come across lately has the same generic look. Purple gradient, glassmorphism card, same font, same hero layout." — [r/micro_saas](https://www.reddit.com/r/micro_saas/comments/1skltqv/stop_making_vibecoded_sites_that_look_like_ai_slop/)
- Rottoways names eight patterns "that repeat with near-perfect consistency":
  - purple-blue gradient hero
  - three-card feature grid
  - Inter weight 700
  - centered everything
  - gradient "Most popular" pill
  - Lucide checks in tinted circles
  - DiceBear avatar fallbacks
  - five-star testimonial rows
  - The specific purple is "between `#7c3aed` and `#4f46e5`", typically Tailwind `bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700`. The article claims "Stripe normalized the violet-to-indigo gradient in 2021."
  - Source: [Rottoways: Why do all AI websites look the same?](https://rottoways.com/blog/ai-generated-website-looks-generic)
- DesignCode (4 June 2026): "The giant all-caps eyebrow. The random status pill. The glow lights that come from nowhere. The purple gradient that somehow appeared even though nobody asked for it. The hero illustration that should have been a photo. The pricing section that belongs to a different website. The button text that wraps into two lines." Default imagery it lists: "abstract blobs, fake dashboards, polished office photos, character illustrations, random glass objects, gradient backgrounds, faceless product mockups." — [DesignCode: How to Avoid AI Slop in Vibe-Coded Landing Pages](https://designcode.io/articles/avoid-ai-slop-vibe-coded-landing-pages)
- On eyebrows: "AI-generated websites are using eyebrows EVERYWHERE now, so they're starting to become an AI tell, kind of like the em dash." — [Darren Shaw (Whitespark) on LinkedIn](https://www.linkedin.com/posts/darrenshawwhitespark_ai-is-ruining-the-eyebrow-heading-which-activity-7508178486004502529-VH1T); also [r/whitespark](https://www.reddit.com/r/whitespark/comments/1wnbwt3/ai_is_ruining_one_of_my_favorite_seo_tricks/)
- "The eyebrow. It's the em dash of PowerPoint." — [Red Unicorn Marketing](https://redunicorn.com.au/blog-eyebrows-em-dashes-of-powerpoint)
- Solo Design describes its own AI-built v1 as "wearing the AI uniform. serif on everything, the italic flourish, the eyebrow label, the tasteful-dark wash". It flags "Italics for emphasis the content never earned"; the fix was "matching the typeface to the register instead of reaching for the most distinctive face on the list." — [solodesign.cc: AI design slop, the tells](https://solodesign.cc/blog/ai-design-slop-the-tells/)

**Maxiality's 18 tells (25 Oct 2026), pooled from several checklists and detectors**
- Identity and layout:
  - "No recognizable visual identity. Cover the logo and the page could belong to a competitor."
  - "a centered hero with a pill badge above the headline, a strip of logos, feature cards and a row of numbers nobody can source."
  - "the same large radius and soft shadow on every card."
  - "Headings and body text close to the same size."
  - "Numbered '1, 2, 3' steps that aren't really a sequence."
- Type and color:
  - "A single word in a headline colored, underlined or set in italic serif, repeated on every headline."
  - "An uppercase label above almost every title."
  - "Gradients on the hero, the buttons and sometimes the headline itself, with colored glows under cards or a faint halo behind the hero."
- Components:
  - "AI images, soft shapes and floating 3D tiles where a real product screenshot would do."
  - "Frosted-glass panels, or a colored stripe down the left edge of a card or a quote."
  - "Emojis standing in for icons, and a sparkle for anything labeled AI."
  - "Testimonials from John Smith, with a stock avatar and no number."
- Motion and copy:
  - "The same fade-up on every section at the same timing, so the page breathes like a metronome."
  - "A logo strip that scrolls by itself, a status dot that pulses with nothing to report, or bounce easing on ordinary buttons."
  - "Headlines that could sit on 10,000 other sites, slogans built as 'Not this. That.', and an em dash in nearly every sentence."
- Summary: "None of these is a problem alone. Together they read as clean, and not intentional."
- Source: [Maxiality: How to spot an AI-generated website](https://maxiality.com/how-to-spot-an-ai-generated-website/)
- Maxiality also tabulates what the model vendors themselves list as defaults:
  - Anthropic's frontend-design skill names Inter/Roboto/Arial/system fonts, purple gradients on white, identical rounded cards, big-number stat strips, "Cream background, serif display, terracotta accent", the "uppercase eyebrow above headings, 01/02/03 markers, one accented word in a headline", and "A fade-up on every section".
  - OpenAI's GPT-5.4 guide says "Avoid purple-on-white defaults" and "Generic SaaS card grid as the first impression", and tells models to prefer real photography.
  - Source: [Maxiality](https://maxiality.com/how-to-spot-an-ai-generated-website/), linking [anthropics/skills frontend-design SKILL.md](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)

**Impeccable's slop catalogue**
- Named patterns, with Impeccable's descriptions:
  - "Purple Gradients Everywhere"
  - "Lazy 'Cool'" ("Glass panels, neon edges, and glowing orbs")
  - "Lazy 'Impact'" ("Buttons bounce, icons wiggle, and badges float")
  - "Side-Tab Cards" ("A colored stripe decorates every rounded card")
  - "Cardocalypse"
  - "Copy-Paste Layouts"
  - "Inter Everywhere"
  - "Massive Icons"
  - "Radial-gradient background halo"
  - "Gradient text"
  - "Cream / beige palette" ("Warm cream surface, reached for by reflex … The tasteful default")
  - "Tiny numbered section labels" ("01 Discover 02 Design 03 Deliver … Keep numbering for steps or an order that matters")
  - "Identical card grids"
  - "Monotonous spacing"
  - "Nested cards"
  - "Pulsing status dot"
  - "Decorative blinking cursor"
  - "Auto-scrolling marquee"
  - "Bounce or elastic easing"
  - "Em-dash overuse"
  - "Generic marketing claims" ("Words like 'supercharge' and 'world-class'")
  - "Forced contrast" ("Not a feature. A platform.")
  - "Placeholder-style illustrations"
  - "Images hidden under overlays" ("94% wash")
  - "Long passages in uppercase are hard to read"
- Source: [Impeccable: Slop](https://impeccable.style/slop/)

**Anthropic's frontend-design skill (quoted from the locally installed copy; the public version is on GitHub and may differ slightly)**
- "AI-generated design right now clusters around some traits:
  1. a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent (often near #D97757 …);
  2. a near-black background with a single bright acid-green or vermilion accent;
  3. a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns;
  4. the SaaS-card kit: … identical rounded cards, one border-radius on everything …, the same soft grey shadow (rgba(0,0,0,.1)) …, and gradient washes as decoration;
  5. template chrome …: a tracked-out ALL-CAPS eyebrow label above every heading; meta strings joined with middle dots ('A · B · C'); labels built as 'WORD — fragment' with a spaced em dash; tinted near-black (#0B0B0B, #111) standing in for black; a monospace face for small data labels; a '→' appended to link and button text."
- Also: "fade-and-slide-up entrances on each section and hover transitions on every card are the generic default and read as AI-generated. Motion that answers a person's action (opening, expanding, confirming) is welcome when it shows what changed."
- And "Avoid … Accenting just a single word or phrase in a headline … Using all caps for labels … Adding unnecessary typographic labels above content."
- Source: [anthropics/skills: frontend-design SKILL.md](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)

**Anti-slop prompt (Abhijay Vuyyuru)**
- "No radial orbs, dot grids, liquid glass, decorative colored stripes, sparkle icons, emojis, or animated arrows. Don't put shadows on everything or use soft rounded corners throughout. Don't use Inter, Geist, Space Grotesk, or Lucide icons. … Don't default to three feature cards, bento grids … Don't invent testimonials, logos, statistics, customers, or claims." — [AI Action Letter #81](https://abhijayvuyyuru.substack.com/p/how-can-your-vibe-coded-website-not)

### Inferences
**Avoid-list for Nobomi**, consolidated from the sources above. Each item recurs in two or more independent sources.
1. **Colour:**
   - no purple, violet or indigo gradients
   - no glow halos or radial spotlights
   - no gradient text
   - no neon-on-dark
   - No reflexive cream + serif + terracotta (#F4F1EA / #D97757). For a South African community brand this is the biggest trap, because "warm and earthy" will pull directly toward it. Derive the palette from the Foundation's actual photographs, place and existing brand assets instead.
2. **Surfaces:** no glassmorphism or frosted panels; no identical rounded cards with the same soft shadow; no nested cards; no coloured left-stripe cards; no bento grid by default.
3. **Type chrome:**
   - no tracked-out ALL-CAPS eyebrow on every section
   - no single italic-serif or coloured word in every headline
   - no "01/02/03" on content that isn't a sequence
   - no `A · B · C` meta strings
   - no "→" on every link
   - no monospace micro-labels used as decoration
   - not Inter for everything
4. **Layout:** not center-aligned everything; not the hero → logo strip → three feature cards → stat strip → testimonials → CTA template; vary section composition by content.
5. **Imagery:** no AI-generated people or communities, which is a serious ethical issue for an NPO. Also avoid abstract 3D blobs, character illustrations, polished stock office photos and images buried under 90%+ overlays. Use real, consented photographs of Nobomi's people and places.
6. **Motion:** not the same fade-up on every section; no auto-scrolling logo or partner marquee; no bounce or elastic easing; no pulsing dots; no decorative blinking cursors; no hover animation on every card. Instead, build one orchestrated signature moment, plus motion that responds to user actions.
7. **Copy and trust:**
   - no invented testimonials, beneficiary quotes, statistics or partner logos
   - no "Not X. Y." slogans
   - no em dash in every sentence
   - no generic NPO phrases ("Empowering communities, one step at a time", "making a difference", "transforming lives")
   - Use specific names, places, dates and numbers that can be verified.
8. **Icons:** no emoji standing in for icons, no sparkle icons, no oversized icon tiles. Use icons only where they clarify an action.

### Gaps
- The specific phrase "Empowering communities, one step at a time" was not found quoted in any critic source. The general "generic marketing claims / headlines for any company" tell is well sourced, but no NPO-specific slop-copy list was found.
- "Glassmorphism" and "Inter everywhere" are well sourced. "Generic stock 3D blobs" is supported (DesignCode, Maxiality). No source specifically called out "excessive section dividers"; Anthropic's skill mentions "hairline rules" only within the broadsheet cluster.
- Yuwen Lu's X article "Signs of vibe coded UI" ("This, in my opinion, is becoming the new purple gradient") could not be read in full. What "this" refers to is unknown. [x.com/yuwen_lu_](https://x.com/yuwen_lu_/article/2041187936738447565?lang=en)
- Muzli's "7 signs" article is paywalled beyond the intro. Its seven signs are listed only in summary: "the default look, the same radius and spacing everywhere, headlines for any company, only the happy path, everything visible at once, reasons that do not match the screen, and basics that were never checked."
- No Hacker News thread was retrieved.

---

## 5. What typographic practices make a site feel art-directed, and which distinctive free typefaces suit a warm, human, African community brand?

### Takeaway
- **Art-directed type means:**
  - a clear, high-contrast scale where display sizes truly dominate and body text ranks below them
  - one characterful display face used with conviction (ALNF's slogan-scale lettering is the nonprofit proof)
  - comfortable measure (65–75 characters)
  - left-aligned body text
  - no decorative accents (single italic word, all-caps labels) that the content hasn't earned
- **Free, licence-safe sources:** Google Fonts and Fontshare (free for commercial use), plus Velvetyne (open source).
- **Pangram Pangram is not free for an organisation's live website.** Its free downloads are personal-use trials only.
- **African-designed families on Google Fonts:** Ojuju (Nigeria), Madimi One (Zimbabwe), Agbalumo and Sankofa Display are distinctive, culturally grounded options.

### Cited Findings
**Typographic practice**
- ALNF (charity SOTD) built the site around "big, bold, lettering" by typographer Kris Andrew Small, with copy rewritten into "short, powerful statements that no longer needed to be read and comprehended linearly". — [Nightjar: ALNF](https://nightjar.co/work/alnf)
- Tells to avoid: "Headings and body text close to the same size, so nothing ranks" and "One font for everything, or too many styles with no logic for when each appears." — [Maxiality](https://maxiality.com/how-to-spot-an-ai-generated-website/)
- Measure and alignment: "Try a text width of 65–75 characters." Justified paragraphs "can leave distracting gaps between words. Align body text to the start of the line." "Long passages in uppercase are hard to read. We recognize words by their shape, which all-caps removes." — [Impeccable: Slop](https://impeccable.style/slop/)
- "Inter everywhere, paired with an interchangeable product pitch. Typography should help give this product a voice." — [Impeccable: Slop](https://impeccable.style/slop/)
- The fix for an over-styled AI look was "matching the typeface to the register instead of reaching for the most distinctive face on the list". — [solodesign.cc](https://solodesign.cc/blog/ai-design-slop-the-tells/)
- Model guides themselves now steer away from Inter, Roboto and Arial. Anthropic names them as defaults. OpenAI's GPT-5.4 guide says to avoid them, although "the earlier GPT-5 guide still recommended Inter and Geist". — [Maxiality](https://maxiality.com/how-to-spot-an-ai-generated-website/)
- When split text is animated, GSAP recommends `font-kerning: none; text-rendering: optimizeSpeed;`. Kerning is therefore traded off on animated display lines. — [GSAP SplitText docs](https://gsap.com/docs/v3/Plugins/SplitText/)

**Free and open-source sources, and licensing**
- **Fontshare:** "All Fontshare fonts are 100% free for personal and commercial use." The ITF Free Font License grants use "for personal or commercial purposes, free of charge and for an unlimited period of time". The catalogue also includes open-source families. — [Fontshare: ITF FFL licence](https://www.fontshare.com/licenses/itf-ffl); [Fontshare](https://www.fontshare.com/)
- **Pangram Pangram:** "All of our fonts are free to try for personal use as long as it is not used in a commercial project." "All our commercial licenses start at $40." — [Pangram Pangram FAQ](https://pangrampangram.com/pages/faq); [Pangram Pangram](https://pangrampangram.com/)
- **Velvetyne:** "Velvetyne VTF, or the Velvetyne Type Foundry, launched in 2010 and have since been designing and distributing free and open source typefaces." — [Domestika: 13 Best Free Fonts Websites](https://www.domestika.org/en/blog/11431-13-best-free-fonts-websites)

**African-designed families on Google Fonts (free)**
- **Ojuju**, by Chisaokwu Joboson ("a Nigerian-based brand and type designer"): "a san-serif typeface of an afro-grotesque style … Rooted in the eye cuttings on the masks of African masquerades … with varying apertures as it moves from extra-light to bold. With 7 weights, 1000+ glyphs, and support for 874 languages … It's a reverse contrast variable font." — [The Creative's Note (Aug 2024)](https://thecreativesnote.substack.com/p/google-fonts-adds-ojuju-and-madimi-typefaces)
- **Madimi (Madimi One)**, by Taurai Valerie Mtake ("Zimbabwean-born type designer based in Sweden"): "a rounded-sans with a mixed geometric and organic design … takes inspiration from the gently curved geometry of certain Southern Afrikan graphic symbols. Circles are a main feature … available in 458 languages." — [The Creative's Note](https://thecreativesnote.substack.com/p/google-fonts-adds-ojuju-and-madimi-typefaces)
- **Agbalumo:** "Curvy, chunky, and compact. The Agbalumo display typeface has been designed to represent and capture the beauty of African languages." — [Google Fonts: Agbalumo](https://fonts.google.com/specimen/Agbalumo)
- **Sankofa Display:** "a captivating African typeface that draws inspiration from a rich tapestry of African art styles, with a particular focus on straight-line …" — [Google Fonts: Sankofa Display](https://fonts.google.com/specimen/Sankofa+Display)
- **Questrial**, extended for African-language diacritics, is described by Google Design as a free font for African languages. — [Google Design: Questrial & African languages](https://design.google/library/meet-questrial-African-languages-font)

### Inferences
**Type direction for Nobomi**
- Use one characterful display voice set very large: mission statements as slogans, ALNF-style, with tight but not cramped leading and optical letter-spacing reduced at huge sizes. Pair it with a quiet, highly legible text face, or use a single superfamily.
- Use size and weight contrast, not italic accent words, eyebrows or colour-highlighted words, to create hierarchy.
- An asymmetric 12-column grid with left-aligned text and deliberately varied section compositions is the counter to the "centered everything / card grid" template.

**Candidate pairings, for evaluation and not yet validated in design**
- **Ojuju** (afro-grotesque, reverse-contrast variable) as display, with a neutral readable text face. Its African masquerade-mask provenance gives authentic grounding without resorting to cliché patterning.
- **Madimi One** suits warm, friendly accents in youth-facing sections. It is rounded and inspired by Southern African symbols, though probably too soft as the sole display face for a serious foundation.
- **Agbalumo and Sankofa Display** are very characterful. Use them sparingly, for a single word-mark-like moment, not for body or UI.
- Licensing: Fontshare and Google Fonts faces are safe. Do not ship Pangram Pangram fonts without a paid licence.

**Practical checks**
- Confirm glyph coverage for any South African language text the site will carry. Sepedi uses š, and Tshivenḓa uses ḓ, ḽ, ṅ, ṋ, ṱ.
- Self-host WOFF2 subsets, `preload` the display face, and use `font-display: swap`. With SplitText `autoSplit`, a re-split after the font loads is handled automatically.
- Avoid falling back on the most popular "free premium" Fontshare grotesks (e.g. Satoshi, General Sans, Clash Display). This is an unsourced observation: they are now common in templates and vibe-coded sites, so they risk reading as default. The same logic critics apply to Inter and Geist applies here.

### Gaps
- I did not fetch Collletttivo's catalogue or licence, or a current list of specific Fontshare family names and their licences (some are ITF FFL, some open source). Verify per family.
- I did not find a South African type foundry with free web fonts, nor a source on South African designers' typefaces on Google Fonts.
- I found no source analysing font-pairing statistics among 2025–2026 SOTD winners. The claim that award sites favour one strong display face over pairing many fonts is an inference from ALNF and the slop literature, not a measured finding.
- Variable-font axes and weights for Madimi One, Agbalumo and Sankofa Display were not confirmed.
