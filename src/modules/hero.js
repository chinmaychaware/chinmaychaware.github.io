import gsap from 'gsap';
import { $, $$, assetUrl, prefersReducedMotion, isFinePointer } from './utils.js';

const COVFIG = {
  standards: `<svg viewBox="0 0 90 100" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <rect x="14" y="22" width="34" height="46" fill="none" stroke-width="2.4"/>
    <path d="M20 32H42M20 40H38M20 48H42M20 56H32" fill="none" stroke-width="1.6"/>
    <circle cx="64" cy="18" r="4" stroke="none"/><path d="M60 25h8l4 35H56z" stroke="none"/>
    <path d="M60 60L58 98M68 60L70 98" fill="none" stroke-width="1.8"/><path d="M58 98H54M70 98H74" fill="none" stroke-width="1.5"/>
    <path d="M60 29L48 38" fill="none" stroke-width="1.8"/><path d="M68 29L75 45" fill="none" stroke-width="1.8"/></svg>`,
  works: `<svg viewBox="0 0 90 100" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M23 22L11 99M23 22L35 99M23 50V99" fill="none" stroke-width="1.7"/>
    <rect x="7" y="24" width="32" height="26" fill="#fff" stroke-width="2.4"/><rect x="11" y="28" width="9" height="9" stroke="none"/><rect x="22" y="36" width="13" height="10" stroke="none" opacity=".55"/><circle cx="31" cy="31" r="2.6" stroke="none"/>
    <ellipse cx="65" cy="17.6" rx="3.6" ry="4.6" stroke="none"/><path d="M61.6 15Q65 10.8 68.6 15Z" stroke="none"/><path d="M63.6 21.8h2.8v3.6h-2.8z" stroke="none"/>
    <path d="M60.4 25.6Q65 24.2 69.6 25.6L70.8 55H59.4Z" stroke="none"/>
    <path d="M61.8 55L60.6 98.6M68.2 55L69.6 98.6" fill="none" stroke-width="2"/><path d="M60.6 99H56.6M69.6 99H73.4" fill="none" stroke-width="1.5"/>
    <path d="M61 29L50.6 34.4L42.6 33" fill="none" stroke-width="1.7"/><path d="M69.2 29Q73 40 70.4 50" fill="none" stroke-width="1.7"/></svg>`,
  viz: `<svg viewBox="0 0 60 100" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="10,36 30,24 50,36 30,48" fill="none" stroke-width="2.2"/>
    <path d="M10 36V56L30 68L50 56V36M30 48V68" fill="none" stroke-width="2"/>
    <circle cx="30" cy="13" r="3.5" stroke="none"/>
    <path d="M24 75L20 98M36 75L40 98" fill="none" stroke-width="1.8"/></svg>`,
  coord: `<svg viewBox="0 0 80 100" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <rect x="46" y="60" width="32" height="2.4" stroke="none"/><path d="M49.4 62.4V99M74.6 62.4V99" fill="none" stroke-width="1.6"/>
    <path d="M53 59.4L56.2 45H70.8L67.6 59.4Z" stroke="none"/><rect x="50" y="58.2" width="20" height="1.8" stroke="none"/>
    <rect x="18" y="69" width="18" height="2.4" stroke="none"/><path d="M20.4 71.4L18.4 99M33.6 71.4L35.6 99" fill="none" stroke-width="1.5"/>
    <ellipse cx="29.6" cy="27.4" rx="3.5" ry="4.5" stroke="none"/><path d="M28.2 31.4h2.8V35h-2.8z" stroke="none"/>
    <path d="M25 35Q29.6 33.6 34.2 35L35.4 68H24.6Z" stroke="none"/>
    <path d="M28 66.6L44.2 67.4L45.2 98.6M30.8 68.4L42 69.6L41.8 98.6" fill="none" stroke-width="2.2"/><path d="M45.2 99H49M41.8 99H45.4" fill="none" stroke-width="1.5"/>
    <path d="M33.6 38.4Q40 47.6 52.6 52.4" fill="none" stroke-width="1.7"/></svg>`,
  bim: `<svg viewBox="0 0 80 100" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 50Q4 46 8 46H12V84H4Z" stroke="none"/><rect x="4" y="68" width="30" height="16" rx="3" stroke="none"/><rect x="28" y="60" width="6" height="24" rx="2.4" stroke="none"/>
    <path d="M8 84L6.4 99M30 84L31.6 99" fill="none" stroke-width="1.7"/>
    <ellipse cx="57" cy="17.6" rx="3.5" ry="4.5" stroke="none"/><path d="M55.6 21.8h2.8v3.6h-2.8z" stroke="none"/>
    <path d="M52.6 25.6Q57 24.2 61.4 25.6L66 60Q57 62.6 48 60Z" stroke="none"/>
    <path d="M54 60L52.8 98.6M60 60L61.4 98.6" fill="none" stroke-width="1.8"/><path d="M52.8 99H48.8M61.4 99H65.2" fill="none" stroke-width="1.5"/>
    <g transform="rotate(-7 52 40)"><rect x="34" y="30" width="34" height="23" fill="#fff" stroke-width="1.6"/><path d="M38 34H62V49H38ZM50 34V42M50 42H62M38 43H45" fill="none" stroke-width="1"/></g></svg>`,
  contact: `<svg viewBox="0 0 100 100" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M48 6H86Q92 6 92 12V30Q92 36 86 36H62L54 44L55.6 36H48Q42 36 42 30V12Q42 6 48 6Z" stroke="none"/>
    <text x="67" y="27" text-anchor="middle" font-size="15" font-weight="700" fill="#132339" stroke="none" font-family="Montserrat, sans-serif">hi!</text>
    <ellipse cx="27" cy="23.4" rx="3.5" ry="4.5" stroke="none"/><path d="M25.6 27.6h2.8v3.6h-2.8z" stroke="none"/>
    <path d="M22.4 31.4Q27 30 31.6 31.4L36.2 64Q27 66.6 17.8 64Z" stroke="none"/>
    <path d="M24 64L22.8 98.6M30 64L31.6 98.6" fill="none" stroke-width="1.8"/><path d="M22.8 99H18.8M31.6 99H35.4" fill="none" stroke-width="1.5"/></svg>`,
  about: `<svg viewBox="0 0 60 60" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="30" cy="14" r="5" stroke="none"/>
    <path d="M22 24Q30 21 38 24L41 44H19Z" stroke="none"/>
    <path d="M25 44L23 58M35 44L37 58" fill="none" stroke-width="2.2"/></svg>`
};

const BLOCKS = [
  { k: 'A', x: 19.2, y: 19.2, w: 26.4, h: 26.4, cls: 'blur', d: 0.25 },
  { k: 'B', x: 45.6, y: 58.8, w: 105.6, h: 26.4, cls: 'm', d: 0.45, lab: 'about me', go: '#about' },
  { k: 'C', x: 45.6, y: 85.2, w: 26.4, h: 26.4, cls: '', d: 0.8, lab: 'standards', go: '#g-standards' },
  { k: 'D', x: 164.4, y: 85.2, w: 26.4, h: 26.4, cls: 'm', d: 0.6, lab: 'my works', go: '#work' },
  { k: 'E', x: 85.2, y: 111.6, w: 26.4, h: 52.8, cls: '', d: 1, lab: 'visualization', go: '#g-viz' },
  { k: 'F', x: 204, y: 124.8, w: 26.4, h: 26.4, cls: '', d: 0.7, lab: 'coordination', go: '#g-coord' },
  { k: 'G', x: 45.6, y: 138, w: 26.4, h: 26.4, cls: '', d: 0.9, lab: 'bim modeling', go: '#g-bim' },
  { k: 'H', x: 19.2, y: 164.4, w: 52.8, h: 26.4, cls: '', d: 0.4, lab: 'contact', go: '#contact' },
  { k: 'I', x: 111.6, y: 164.4, w: 26.4, h: 26.4, cls: 'blur', d: 0.3 }
];

const FIGS = [
  ['B', 'about', '#ffffff', 116, 69.4, 16.3, 15.6],
  ['C', 'standards', '#ffffff', 48.4, 95.2, 19.6, 16.4],
  ['D', 'works', '#132339', 165.4, 61.6, 23.4, 23.8],
  ['E', 'viz', '#ffffff', 93, 146.6, 13.5, 17.6],
  ['F', 'coord', '#ffffff', 207.6, 135.4, 19.2, 15.8],
  ['G', 'bim', '#132339', 46, 118.8, 22.4, 19.4],
  ['H', 'contact', '#ffffff', 21.6, 172.2, 24, 18.6]
];

const u = (v) => `calc(var(--u) * ${v})`;

function put(el, x, y, w, h) {
  el.style.left = u(x);
  el.style.top = u(y);
  if (w != null) el.style.width = u(w);
  if (h != null) el.style.height = u(h);
}

export function initHero() {
  const stage = $('#stage');
  if (!stage) return;
  const reduce = prefersReducedMotion();
  const fine = isFinePointer();

  const addDisc = (x, y, size, d) => {
    const disc = document.createElement('div');
    disc.className = 's-disc';
    put(disc, x, y, size, size);
    disc.dataset.d = String(d);
    stage.appendChild(disc);
  };

  addDisc(86, 16, 30, 1.8);
  addDisc(244, 148, 34, 1.4);

  const byKey = {};
  BLOCKS.forEach((b) => {
    const el = document.createElement(b.go ? 'a' : 'div');
    el.className = `s-block ${b.cls}${b.go ? ' go' : ''}`;
    put(el, b.x, b.y, b.w, b.h);
    el.dataset.d = String(b.d);
    if (b.go) {
      el.href = b.go;
      el.dataset.cursor = b.lab;
      el.setAttribute('aria-label', b.lab);
      el.innerHTML = `<span class="lab">${b.lab}</span>`;
    }
    stage.appendChild(el);
    byKey[b.k] = { el, b };
  });

  const yearEl = document.createElement('div');
  yearEl.className = 's-year';
  yearEl.style.position = 'absolute';
  yearEl.style.left = u(3.4);
  yearEl.style.top = u(0.8);
 
  byKey.B.el.appendChild(yearEl);

  FIGS.forEach(([key, img, color, x, y, w, h], i) => {
    const { el, b } = byKey[key];
    const fig = document.createElement('div');
    fig.className = `s-fig f-${img}${reduce ? '' : ' idle'}`;
    put(fig, x - b.x, y - b.y, w, h);
    fig.innerHTML = `<i class="svgfig" style="color:${color};animation-delay:${(i * 0.31).toFixed(2)}s">${COVFIG[img]}</i>`;
    el.appendChild(fig);
  });

  const spacedRow = (txt, x, y, w, size, color) => {
    const row = document.createElement('div');
    row.className = 's-text';
    put(row, x, y, w);
    row.style.fontSize = u(size);
    row.style.color = color;
    row.innerHTML = txt.split('').map((c) => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('');
    row.dataset.d = '.15';
    stage.appendChild(row);
  };

  spacedRow('bim architecture', 19.2, 49.5, 251, 5.2, 'var(--maroon)');
  spacedRow('scan-to-bim · mep', 76, 104, 84, 4.2, 'var(--steel)');
  spacedRow('revit · navisworks · lod 350', 118, 155.5, 152, 4, 'var(--steel)');

  const big = document.createElement('div');
  big.className = 's-big';
  put(big, 113, 116);
  big.innerHTML = 'portfo<br>lio';
  big.dataset.d = '.25';
  stage.appendChild(big);

  const by = document.createElement('div');
  by.className = 's-text';
  put(by, 78, 184, 180);
  by.style.fontSize = u(4.3);
  by.style.color = 'var(--ink)';
  by.style.justifyContent = 'flex-start';
  by.innerHTML =
    `<span>b</span><span style="margin-left:${u(19)}">y</span>` +
    `<span style="margin-left:${u(38)};display:flex;justify-content:space-between;width:${u(112)}">` +
    'chinmaychaware'
      .split('')
      .map((c, idx) => (idx < 7 ? `<span>${c}</span>` : `<b>${c}</b>`))
      .join('') +
    '</span>';
  stage.appendChild(by);

  const logo = document.createElement('img');
  logo.className = 's-logo';
  logo.src = assetUrl('/assets/logo_c.svg');
  logo.alt = 'Chinmay Chaware monogram';
  put(logo, 257, 178, null, 11);
  logo.dataset.d = '.2';
  stage.appendChild(logo);

  const updateUnit = () => stage.style.setProperty('--u', `${stage.clientWidth / 297}px`);
  updateUnit();
  window.addEventListener('resize', updateUnit);

  if (!reduce) {
    const par = $$('[data-d]', stage);
    const goBlocks = $$('.s-block.go', stage);
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    if (fine) {
      window.addEventListener('mousemove', (e) => {
        tx = e.clientX / window.innerWidth - 0.5;
        ty = e.clientY / window.innerHeight - 0.5;
        goBlocks.forEach((b) => {
          const rect = b.getBoundingClientRect();
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);
          const dist = Math.hypot(dx, dy);
          const prox = Math.max(0, 1 - dist / 240);
          gsap.to(b, {
            scale: 1 + prox * 0.045,
            rotateX: (-dy / 220) * prox * 8,
            rotateY: (dx / 220) * prox * 8,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        });
      });
    }

    window.addEventListener('deviceorientation', (e) => {
      if (e.gamma == null) return;
      tx = Math.max(-0.5, Math.min(0.5, e.gamma / 60));
      ty = Math.max(-0.5, Math.min(0.5, (e.beta - 40) / 60));
    });

    const tick = () => {
      cx += (tx - cx) * 0.07;
      cy += (ty - cy) * 0.07;
      const k = Math.min(stage.clientWidth, 1400) / 38;
      par.forEach((el) => {
        const d = Number(el.dataset.d);
        el.style.transform = `translate3d(${(cx * d * k).toFixed(2)}px, ${(cy * d * k).toFixed(2)}px, 0)`;
      });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  $$('.s-block.go', stage).forEach((block) => {
    block.addEventListener('click', () => {
      $$('.s-fig', block).forEach((f) => {
        f.classList.remove('jump');
        void f.offsetWidth;
        f.classList.add('jump');
      });
    });
  });

  const intro = $('#intro');
  const finishIntro = () => {
    if (!intro || intro.dataset.done) return;
    intro.dataset.done = '1';
    stage.classList.remove('pre');
    $('.s-logo', stage)?.classList.remove('hold');
    setTimeout(() => intro.remove(), 350);
  };

  if (intro && !reduce && window.scrollY < 40 && (!window.location.hash || window.location.hash === '#top')) {
    stage.classList.add('pre');
    const stageLogo = $('.s-logo', stage);
    stageLogo?.classList.add('hold');
    requestAnimationFrame(() => intro.classList.add('show'));
    setTimeout(() => {
      const introLogo = $('.intro-logo', intro);
      if (introLogo && stageLogo) {
        const a = introLogo.getBoundingClientRect();
        const b = stageLogo.getBoundingClientRect();
        const s = b.height / a.height;
        const dx = b.left + b.width / 2 - (a.left + a.width / 2);
        const dy = b.top + b.height / 2 - (a.top + a.height / 2);
        introLogo.style.transform = `translate(${dx}px, ${dy}px) scale(${s})`;
      }
      intro.classList.add('fly');
      setTimeout(() => stage.classList.remove('pre'), 220);
      setTimeout(() => {
        stageLogo?.classList.remove('hold');
        intro.classList.add('gone');
      }, 950);
      setTimeout(finishIntro, 1400);
    }, 1150);

    ['click', 'wheel', 'keydown', 'touchstart'].forEach((ev) => {
      window.addEventListener(
        ev,
        () => {
          if (intro.isConnected && !intro.classList.contains('fly')) {
            intro.classList.add('gone');
            finishIntro();
          }
        },
        { once: true, passive: true }
      );
    });
  } else {
    intro?.remove();
  }
}
