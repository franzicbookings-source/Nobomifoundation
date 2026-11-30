import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = import.meta.dirname;

// Inline shared partials at build and dev time:
//   <!-- include:header current=about -->
// The `current` value marks the matching nav link (data-nav="about") as the current page.
function htmlPartials() {
  return {
    name: 'html-partials',
    transformIndexHtml(html) {
      return html.replace(/<!--\s*include:([\w-]+)(?:\s+current=([\w-]+))?\s*-->/g, (_, name, current) => {
        let partial = readFileSync(resolve(root, 'partials', `${name}.html`), 'utf8');
        if (current) {
          partial = partial.replaceAll(`data-nav="${current}"`, `data-nav="${current}" aria-current="page"`);
        }
        return partial;
      });
    },
  };
}

// Preload the two text faces in built pages so headings do not jump when the fonts arrive.
function preloadFonts() {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const files = Object.keys(ctx.bundle).filter((f) => /(ojuju-latin-wght-normal|newsreader-latin-opsz-normal)-[\w-]+\.woff2$/.test(f));
        const tags = files.map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin>`).join('\n  ');
        return html.replace('</title>', `</title>\n  ${tags}`);
      },
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [htmlPartials(), preloadFonts()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        about: resolve(root, 'about.html'),
        work: resolve(root, 'work.html'),
        give: resolve(root, 'give.html'),
        privacy: resolve(root, 'privacy.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
});
