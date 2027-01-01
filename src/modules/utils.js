export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isFinePointer = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * Resolve asset paths cleanly for both root and relative Vite base deploys.
 */
export function assetUrl(path) {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path)) return path;
  return path.startsWith('/') ? `.${path}` : path;
}

/**
 * Split text into staggered spans for reveal letter animation.
 */
export function spacedLetters(el) {
  if (!el) return;
  const text = el.textContent.trim();
  let idx = 0;
  el.innerHTML = text
    .split(' ')
    .map(
      (word) =>
        `<i class="w">${[...word]
          .map((ch) => `<span style="transition-delay:${idx++ * 35}ms">${ch}</span>`)
          .join('')}</i>`
    )
    .join(`<span style="transition-delay:${idx++ * 35}ms">&nbsp;</span>`);
}

/**
 * Attach an architectural placeholder fallback if an image fails to load.
 */
export function bindImageFallback(img, label) {
  if (!img) return;
  img.addEventListener(
    'error',
    () => {
      const box = document.createElement('span');
      box.className = 'img-placeholder';
      box.textContent = label || img.getAttribute('src') || 'missing asset';
      img.replaceWith(box);
    },
    { once: true }
  );
}

/**
 * Load all structured JSON files in parallel from /data/.
 */
export async function loadPortfolioData() {
  const files = ['profile', 'resume', 'works', 'videos', 'stats', 'haven'];
  const entries = await Promise.all(
    files.map(async (name) => {
      const res = await fetch(`./data/${name}.json`);
      if (!res.ok) {
        throw new Error(`Failed to load data/${name}.json (${res.status})`);
      }
      return [name, await res.json()];
    })
  );
  return Object.fromEntries(entries);
}
