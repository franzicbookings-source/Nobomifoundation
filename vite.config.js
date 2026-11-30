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

export default defineConfig({
  base: './',
  plugins: [htmlPartials()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        about: resolve(root, 'about.html'),
        work: resolve(root, 'work.html'),
        give: resolve(root, 'give.html'),
        privacy: resolve(root, 'privacy.html'),
      },
    },
  },
});
