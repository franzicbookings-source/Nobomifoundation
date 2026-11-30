import '@fontsource-variable/ojuju';
import '@fontsource-variable/newsreader/opsz.css';
import 'lenis/dist/lenis.css';
import './styles.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
root.classList.add('js');

const $ = (sel, scope = document) => scope.querySelector(sel);
const $$ = (sel, scope = document) => [...scope.querySelectorAll(sel)];

// sessionStorage can throw (private windows, blocked storage): never let that break the page.
const store = {
  get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* storage unavailable */ } },
  del: (k) => { try { sessionStorage.removeItem(k); } catch { /* storage unavailable */ } },
};
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ------------------------------------------------------------------
   Intro (home, first visit in a session): a ruler counts to 30 cm,
   our founder's length at birth, then the wall lifts.
   Returns how long the page beneath should wait before its own entrance.
   ------------------------------------------------------------------ */
function playIntro() {
  if (!root.classList.contains('is-intro')) return 0;
  const el = document.createElement('div');
  el.className = 'curtain';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <svg class="curtain__rule" viewBox="0 0 1000 18" preserveAspectRatio="none"><path pathLength="1" d="M0 9.6 C 240 8.1, 560 10.6, 1000 8.7"/></svg>
    <div class="curtain__count"><span class="curtain__num">0</span><span class="curtain__unit">cm</span></div>
    <p class="curtain__line">Born no longer than a ruler.</p>`;
  document.body.appendChild(el);
  root.classList.remove('is-intro');
  store.set('nb-intro', '1');

  const num = $('.curtain__num', el);
  const count = $('.curtain__count', el);
  const path = $('path', el);
  const v = { cm: 0 };
  gsap.set(path, { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.timeline({ onComplete: () => el.remove() })
    .to(path, { strokeDashoffset: 0, duration: 1.15, ease: 'power2.inOut' }, 0)
    .to(v, {
      cm: 30,
      duration: 1.15,
      ease: 'power2.inOut',
      onUpdate: () => {
        num.textContent = String(Math.round(v.cm));
        count.style.fontWeight = String(Math.round(200 + (v.cm / 30) * 560));
      },
    }, 0)
    .from($('.curtain__line', el), { opacity: 0, y: 14, duration: 0.7, ease: 'expo.out' }, 0.25)
    .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.95, ease: 'expo.inOut' }, 1.5);
  return 1.95;
}

/* ------------------------------------------------------------------
   Page veil: school-jersey green slides over the page between pages.
   ------------------------------------------------------------------ */
let veil = null;
function initVeil() {
  if (reducedMotion()) {
    root.classList.remove('is-veiled');
    store.del('nb-veil');
    return;
  }
  veil = document.createElement('div');
  veil.className = 'veil';
  veil.setAttribute('aria-hidden', 'true');
  veil.innerHTML = '<span class="veil__mark">Nobomi</span>';
  document.body.appendChild(veil);

  if (root.classList.contains('is-veiled')) {
    gsap.set(veil, { clipPath: 'inset(0% 0% 0% 0%)' });
    root.classList.remove('is-veiled');
    gsap.to(veil, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.85, ease: 'expo.inOut', delay: 0.05 });
  }
  store.del('nb-veil');

  // Coming back through the browser's back/forward cache: the veil must not stay closed.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    gsap.set(veil, { clipPath: 'inset(100% 0% 0% 0%)' });
    store.del('nb-veil');
    window.__lenis?.start();
  });
}

const isHome = (path) => /\/(index\.html)?$/.test(path);

function initLinks() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const url = new URL(a.getAttribute('href'), window.location.href);
    if (url.origin !== window.location.origin) return; // phone, WhatsApp and other sites behave normally

    const samePage = url.pathname === window.location.pathname || (isHome(url.pathname) && isHome(window.location.pathname));
    if (samePage) {
      if (!url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      closeMenu?.();
      if (window.__lenis) window.__lenis.scrollTo(target, { offset: -80 });
      else target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
      history.pushState(null, '', url.hash);
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      return;
    }

    if (!veil || reducedMotion()) return;
    e.preventDefault();
    store.set('nb-veil', '1');
    window.__lenis?.stop();
    gsap.fromTo(veil, { clipPath: 'inset(100% 0% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 0.6,
      ease: 'expo.inOut',
      onComplete: () => { window.location.href = url.href; },
    });
  });
}

/* ------------------------------------------------------------------
   Mobile menu
   ------------------------------------------------------------------ */
let closeMenu = null;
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
  closeMenu = () => { if (!menu.hidden) setOpen(false); };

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
    head.classList.toggle('is-solid', y > 40);
    head.classList.toggle('is-hidden', y > last && y > 240 && !document.body.classList.contains('menu-open'));
    last = y;
  };
  window.addEventListener('scroll', update, { passive: true });
  head.addEventListener('focusin', () => head.classList.remove('is-hidden'));
  update();
}

/* ------------------------------------------------------------------
   The ruler rail: 0 to 200 cm along the left edge. The pencil mark
   starts at 30 cm and grows to 170 cm as you read to the end.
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
      const len = long ? w * 0.42 : cm % 5 === 0 ? w * 0.28 : w * 0.16;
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
function initIndex() {
  $$('[data-disclose]').forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      if (reducedMotion()) {
        panel.hidden = open;
        ScrollTrigger.refresh();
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
    const text = `Hello Nobomi Foundation, my name is ${name}. I would like to ${help}.${message ? `\n\n${message}` : ''}`;
    window.open(`https://wa.me/27714951834?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
}

/* ------------------------------------------------------------------
   Motion. Everything lives inside one matchMedia context, so turning on
   "reduce motion" reverts it all and the page simply sits still.
   ------------------------------------------------------------------ */
function initMotion(entranceDelay) {
  const mm = gsap.matchMedia();

  mm.add(
    { motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 860px)', desktop: '(min-width: 1100px)' },
    (ctx) => {
      const { motion, wide } = ctx.conditions;
      if (!motion) return undefined;
      const cleanups = [];
      const listen = (el, type, fn, opts) => { el.addEventListener(type, fn, opts); cleanups.push(() => el.removeEventListener(type, fn, opts)); };

      // Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in step.
      const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // 1. The headline grows into its weight, letter by letter.
      const words = $$('.hero__title .w, [data-grow-load] .w');
      if (words.length) {
        gsap.from(words, { fontWeight: 200, duration: 1.8, ease: 'expo.out', stagger: 0.07, delay: entranceDelay + 0.15 });
      }
      const loadSide = $$('[data-load-after]');
      if (loadSide.length) {
        gsap.from(loadSide, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: entranceDelay + 0.6 });
      }

      // 2. Words that put on weight as you scroll past them.
      $$('[data-grow-word]').forEach((el) => {
        gsap.fromTo(el, { fontWeight: 200 }, {
          fontWeight: Number(el.dataset.growTo || 800),
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 95%', end: 'bottom 35%', scrub: 0.6 },
        });
      });

      // 3. Section headings rise out of a mask, line by line.
      $$('[data-lines]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'line',
          autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.15,
            ease: 'expo.out',
            stagger: 0.09,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }),
        });
      });

      // 4. The introduction fills in word by word, like pencil going over a line.
      const lede = $('.intro__lede');
      if (lede) {
        SplitText.create(lede, {
          type: 'words',
          autoSplit: true,
          onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.16 }, {
            opacity: 1,
            ease: 'none',
            stagger: 0.08,
            scrollTrigger: { trigger: lede, start: 'top 85%', end: 'bottom 50%', scrub: true },
          }),
        });
      }

      // 5. Counts rise, and get heavier as they go.
      $$('[data-count]').forEach((el) => {
        const to = Number(el.dataset.count);
        const final = el.textContent;
        const v = { n: 0 };
        el.textContent = '0';
        el.style.fontWeight = '200';
        cleanups.push(() => { el.textContent = final; el.style.fontWeight = ''; });
        ScrollTrigger.create({
          trigger: el,
          start: 'top 86%',
          once: true,
          onEnter: () => gsap.to(v, {
            n: to,
            duration: Math.min(2.4, 1.1 + to / 70),
            ease: 'power3.out',
            onUpdate: () => {
              el.textContent = String(Math.round(v.n));
              el.style.fontWeight = String(Math.round(200 + (600 * v.n) / to));
            },
          }),
        });
      });
      $$('.count__rule').forEach((rule) => {
        gsap.from(rule, { scaleX: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: rule, start: 'top 90%', once: true } });
      });

      // 6. Growth marks: each pencil line is drawn as its mark reaches the reader.
      $$('.mark').forEach((mark) => {
        const path = $('.mark__pencil path', mark);
        if (path) {
          gsap.set(path, { strokeDasharray: 1, strokeDashoffset: 1 });
          gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: mark, start: 'top 88%', end: 'top 62%', scrub: 0.5 } });
        }
        gsap.from([$('.mark__date', mark), $('.mark__text', mark)], {
          opacity: 0, x: -12, duration: 0.9, ease: 'expo.out', stagger: 0.06,
          scrollTrigger: { trigger: mark, start: 'top 80%', once: true },
        });
        const snap = $('.snap__paper', mark);
        if (snap) {
          gsap.from(snap, { y: 40, rotation: -6, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: mark, start: 'top 78%', once: true } });
        }
      });

      // 7. The school ruler in the founder story: ticks are drawn in, left to right.
      const rulerTicks = $$('.ruler-svg line');
      if (rulerTicks.length) {
        gsap.from(rulerTicks, {
          scaleY: 0, transformOrigin: '50% 0%', duration: 0.5, ease: 'power2.out', stagger: { amount: 1.1 },
          scrollTrigger: { trigger: '.ruler-svg', start: 'top 85%', once: true },
        });
      }

      // 8. Painted walls and photographs open like a door from the top.
      $$('[data-reveal-wall]').forEach((wall) => {
        gsap.fromTo(wall, { clipPath: 'inset(0% 0% 100% 0%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.out',
          scrollTrigger: { trigger: wall, start: 'top 82%', once: true },
        });
        const sign = $('.wall__sign', wall);
        if (sign && wide) {
          gsap.fromTo(sign, { yPercent: 18 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: wall, start: 'top bottom', end: 'bottom top', scrub: true } });
        }
      });
      $$('[data-reveal-photo]').forEach((fig) => {
        const frame = $('.photo__frame', fig) || fig;
        const img = $('img', frame);
        const tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 86%', once: true } });
        tl.fromTo(frame, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'expo.out', delay: fig.closest('.page-hero') ? entranceDelay + 0.2 : 0 });
        if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.7, ease: 'expo.out' }, '<');
      });

      // 9. Depth: a few pictures drift at their own pace (wide screens only).
      if (wide) {
        $$('[data-speed]').forEach((el) => {
          gsap.to(el, { yPercent: Number(el.dataset.speed), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
        const heroImg = $('.hero__photo img');
        if (heroImg) {
          gsap.to(heroImg, { scale: 1.06, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
        }
      }

      // 10. Work index: a picture of each campaign follows the pointer.
      const peek = $('.peek');
      const list = $('.index__list');
      if (peek && list && wide && finePointer()) {
        const layers = $$('.peek__layer', peek);
        gsap.set(peek, { yPercent: -50, scale: 0.86 });
        const xTo = gsap.quickTo(peek, 'x', { duration: 0.65, ease: 'power3' });
        const yTo = gsap.quickTo(peek, 'y', { duration: 0.65, ease: 'power3' });
        listen(list, 'pointermove', (e) => {
          const w = peek.offsetWidth;
          xTo(Math.min(e.clientX + 28, window.innerWidth - w - 24));
          yTo(e.clientY);
        });
        $$('.index__btn', list).forEach((btn) => {
          listen(btn, 'pointerenter', () => {
            layers.forEach((l) => l.classList.toggle('is-on', l.dataset.peek === btn.dataset.peek));
            gsap.to(peek, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'expo.out' });
          });
        });
        listen(list, 'pointerleave', () => gsap.to(peek, { autoAlpha: 0, scale: 0.86, duration: 0.35, ease: 'power2.out' }));
      }

      // 11. Buttons lean toward the pointer.
      if (finePointer()) {
        $$('.btn').forEach((btn) => {
          const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3' });
          const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3' });
          listen(btn, 'pointermove', (e) => {
            const r = btn.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.2);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.32);
          });
          listen(btn, 'pointerleave', () => { xTo(0); yTo(0); });
        });
      }

      return () => {
        cleanups.forEach((fn) => fn());
        gsap.ticker.remove(raf);
        lenis.destroy();
        window.__lenis = undefined;
      };
    },
  );
}

/* ------------------------------------------------------------------ */
const entranceDelay = playIntro();
initVeil();
initLinks();
drawSchoolRuler();
initMotion(entranceDelay);
initMenu();
initHeader();
initRule();
initIndex();
initForm();

// Re-measure once the web fonts have arrived (they change line lengths).
document.fonts?.ready.then(() => ScrollTrigger.refresh());
