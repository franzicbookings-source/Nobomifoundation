import '@fontsource-variable/ojuju';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import 'lenis/dist/lenis.css';
import './styles.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
document.documentElement.classList.add('js');

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ------------------------------------------------------------------
   Mobile menu
   ------------------------------------------------------------------ */
function initMenu() {
  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-menu]');
  if (!toggle || !menu) return;
  const label = $('.menu-toggle__label', toggle);

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    label.textContent = open ? 'Close' : 'Menu';
    if (open) {
      window.__lenis?.stop();
      $('a', menu)?.focus();
    } else {
      window.__lenis?.start();
    }
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 860px)').addEventListener('change', (e) => e.matches && setOpen(false));
}

/* ------------------------------------------------------------------
   Header: tucks away while reading down, returns when scrolling up
   ------------------------------------------------------------------ */
function initHeader() {
  const head = $('[data-head]');
  if (!head) return;
  let last = window.scrollY;
  const update = () => {
    const y = window.scrollY;
    const goingDown = y > last;
    head.classList.toggle('is-solid', y > 40);
    head.classList.toggle('is-hidden', goingDown && y > 240 && !document.body.classList.contains('menu-open'));
    last = y;
  };
  window.addEventListener('scroll', update, { passive: true });
  head.addEventListener('focusin', () => head.classList.remove('is-hidden'));
  update();
}

/* ------------------------------------------------------------------
   The ruler rail: 0 to 200 cm along the left edge. The pencil mark
   starts at 30 cm (our founder's length at birth, "no longer than a
   ruler") and grows to 170 cm as you read to the end of the page.
   ------------------------------------------------------------------ */
function initRule() {
  const rule = $('.rule');
  if (!rule) return;
  const ticksEl = $('.rule__ticks', rule);
  const mark = $('.rule__mark', rule);
  const cmEl = $('.rule__cm', rule);
  const NS = 'http://www.w3.org/2000/svg';
  const MAX = 200;

  const draw = () => {
    const h = rule.clientHeight;
    const w = rule.clientWidth;
    if (!h || !w) return;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    for (let cm = 0; cm <= MAX; cm += 2) {
      const y = h - (cm / MAX) * h;
      const long = cm % 10 === 0;
      const mid = cm % 10 === 5 || cm % 10 === 4 || cm % 10 === 6 ? false : cm % 5 === 0;
      const len = long ? w * 0.42 : mid ? w * 0.28 : w * 0.16;
      const line = document.createElementNS(NS, 'line');
      line.setAttribute('x1', String(w - len));
      line.setAttribute('x2', String(w));
      line.setAttribute('y1', String(y));
      line.setAttribute('y2', String(y));
      svg.appendChild(line);
      if (long && cm > 0 && cm < MAX) {
        const t = document.createElementNS(NS, 'text');
        t.setAttribute('x', '6');
        t.setAttribute('y', String(y + 3));
        t.textContent = String(cm);
        svg.appendChild(t);
      }
    }
    ticksEl.replaceChildren(svg);
  };

  const place = () => {
    const h = rule.clientHeight;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    const cm = 30 + p * 140;
    mark.style.transform = `translateY(${-(cm / MAX) * h}px)`;
    cmEl.textContent = String(Math.round(cm));
  };

  draw();
  place();
  window.addEventListener('resize', () => { draw(); place(); });
  window.addEventListener('scroll', place, { passive: true });
}

/* ------------------------------------------------------------------
   The 30 cm school ruler in the founder story
   ------------------------------------------------------------------ */
function drawSchoolRuler() {
  const g = $('#ruler-ticks');
  if (!g) return;
  const NS = 'http://www.w3.org/2000/svg';
  const frag = document.createDocumentFragment();
  for (let mm = 0; mm <= 300; mm += 1) {
    const x = 5 + mm;
    const len = mm % 10 === 0 ? 11 : mm % 5 === 0 ? 7.5 : 4.5;
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', String(x));
    line.setAttribute('x2', String(x));
    line.setAttribute('y1', '0.5');
    line.setAttribute('y2', String(0.5 + len));
    frag.appendChild(line);
    if (mm % 10 === 0) {
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', String(x));
      t.setAttribute('y', '20');
      t.setAttribute('text-anchor', 'middle');
      t.textContent = String(mm / 10);
      frag.appendChild(t);
    }
  }
  g.appendChild(frag);
}

/* ------------------------------------------------------------------
   Programme index: disclosure rows
   ------------------------------------------------------------------ */
function initIndex(reduce) {
  $$('[data-disclose]').forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      if (reduce()) {
        panel.hidden = open;
        return;
      }
      if (open) {
        gsap.to(panel, {
          height: 0,
          duration: 0.5,
          ease: 'power3.inOut',
          onComplete: () => { panel.hidden = true; panel.style.height = ''; ScrollTrigger.refresh(); },
        });
      } else {
        panel.hidden = false;
        gsap.fromTo(panel, { height: 0 }, {
          height: 'auto',
          duration: 0.7,
          ease: 'expo.out',
          onComplete: () => { panel.style.height = ''; ScrollTrigger.refresh(); },
        });
        gsap.from($$('p, dl', panel), { y: 18, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'expo.out', delay: 0.08 });
      }
    });
  });
}

/* ------------------------------------------------------------------
   WhatsApp message composer (Get involved)
   ------------------------------------------------------------------ */
function initForm() {
  const form = $('[data-whatsapp-form]');
  if (!form) return;
  const error = $('[data-form-error]', form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const help = String(data.get('help') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !help) {
      error.textContent = !name ? 'Add your name so we know who is writing.' : 'Choose how you would like to help.';
      (!name ? form.elements.name : form.querySelector('input[name="help"]')).focus();
      return;
    }
    error.textContent = '';
    const text = `Hello Nobomi Foundation, my name is ${name}. I would like to ${help.toLowerCase()}.${message ? `\n\n${message}` : ''}`;
    window.open(`https://wa.me/27714951834?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
}

/* ------------------------------------------------------------------
   Motion
   ------------------------------------------------------------------ */
function initMotion() {
  const mm = gsap.matchMedia();
  let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  mm.add(
    { motion: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)', wide: '(min-width: 860px)' },
    (ctx) => {
      const { motion, wide } = ctx.conditions;
      reduced = !motion;
      if (!motion) return;

      // Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in step.
      const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // 1. The one orchestrated load moment: the headline grows into its weight,
      //    word by word, heavier toward the end of the sentence.
      const words = $$('.hero__title .w, [data-grow-load] .w');
      if (words.length) {
        gsap.from(words, {
          fontWeight: 200,
          duration: 1.8,
          ease: 'expo.out',
          stagger: 0.09,
          delay: 0.15,
        });
      }
      const loadSide = $$('[data-load-after]');
      if (loadSide.length) {
        gsap.from(loadSide, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.7 });
      }

      // 2. Words that put on weight as you scroll past them.
      $$('[data-grow-word]').forEach((el) => {
        const to = Number(el.dataset.growTo || 800);
        gsap.fromTo(el, { fontWeight: 200 }, {
          fontWeight: to,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 95%', end: 'bottom 35%', scrub: 0.6 },
        });
      });

      // 3. Growth marks: each pencil line is drawn as its mark reaches the reader.
      $$('.mark').forEach((mark) => {
        const path = $('.mark__pencil path', mark);
        if (!path) return;
        gsap.set(path, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: { trigger: mark, start: 'top 88%', end: 'top 62%', scrub: 0.5 },
        });
        gsap.from([$('.mark__date', mark), $('.mark__text', mark)], {
          opacity: 0,
          x: -12,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.06,
          scrollTrigger: { trigger: mark, start: 'top 80%', once: true },
        });
      });

      // 4. The school ruler in the founder story: ticks are drawn in, left to right.
      const rulerTicks = $$('.ruler-svg line');
      if (rulerTicks.length) {
        gsap.from(rulerTicks, {
          scaleY: 0,
          transformOrigin: '50% 0%',
          duration: 0.5,
          ease: 'power2.out',
          stagger: { amount: 1.1 },
          scrollTrigger: { trigger: '.ruler-svg', start: 'top 85%', once: true },
        });
      }

      // 5. Painted signs (work page) and portrait frame: a wall revealed like a door opening.
      $$('[data-reveal-wall]').forEach((wall) => {
        gsap.fromTo(wall, { clipPath: 'inset(0 0 100% 0)' }, {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: wall, start: 'top 82%', once: true },
        });
        const sign = $('.wall__sign', wall);
        if (sign && wide) {
          gsap.fromTo(sign, { yPercent: 18 }, {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: { trigger: wall, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        }
      });

      // 6. Hero photograph settles very slightly as the page begins to move.
      const heroImg = $('.hero__photo img');
      if (heroImg && wide) {
        gsap.to(heroImg, {
          scale: 1.06,
          transformOrigin: '50% 100%',
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      }

      return () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
        window.__lenis = undefined;
      };
    },
  );

  // Anchor links go through Lenis when it is running.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || !window.__lenis) return;
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.__lenis.scrollTo(target, { offset: -80 });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  return () => reduced;
}

drawSchoolRuler();
const isReduced = initMotion();
initMenu();
initHeader();
initRule();
initIndex(isReduced);
initForm();

// Re-measure once the web fonts have arrived (they change line lengths).
document.fonts?.ready.then(() => ScrollTrigger.refresh());
