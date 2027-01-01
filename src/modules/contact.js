import { $, $$, isFinePointer, prefersReducedMotion } from './utils.js';

const NV = '#132339';
const doodleFace = (skin, opts = {}) => `
  <circle cx="-19" cy="2" r="4.6" fill="${skin}" stroke="${NV}" stroke-width="1.4"/>
  <circle cx="19" cy="2" r="4.6" fill="${skin}" stroke="${NV}" stroke-width="1.4"/>
  <ellipse cx="0" cy="0" rx="${opts.w || 18}" ry="${opts.h || 18}" fill="${skin}" stroke="${NV}" stroke-width="1.6"/>
  ${
    opts.glasses
      ? `<circle cx="-6.4" cy="-1" r="4.6" fill="none" stroke="${NV}" stroke-width="1.3"/><circle cx="6.4" cy="-1" r="4.6" fill="none" stroke="${NV}" stroke-width="1.3"/><path d="M-1.8 -1h3.6" stroke="${NV}" stroke-width="1.2"/>`
      : ''
  }
  <circle cx="-6.4" cy="-1" r="1.9" fill="${NV}"/><circle cx="6.4" cy="-1" r="1.9" fill="${NV}"/>
  <circle cx="-10.6" cy="5.6" r="2.6" fill="#f08a8a" opacity=".5"/><circle cx="10.6" cy="5.6" r="2.6" fill="#f08a8a" opacity=".5"/>
  ${
    opts.grin
      ? `<path d="M-6 5.6Q0 12.6 6 5.6Z" fill="#fff" stroke="${NV}" stroke-width="1.3" stroke-linejoin="round"/>`
      : `<path d="M-5 6Q0 10.4 5 6" fill="none" stroke="${NV}" stroke-width="1.5" stroke-linecap="round"/>`
  }
`;

const GANG = {
  upin: `${doodleFace('#f1c39b')}<path d="M0 -17.6Q-1.6 -25 3.4 -27" fill="none" stroke="${NV}" stroke-width="1.6" stroke-linecap="round"/>`,
  ipin: `${doodleFace('#f1c39b', { grin: 1 })}`,
  meimei: `<circle cx="-18" cy="-13" r="6.4" fill="#1b1b22"/><circle cx="18" cy="-13" r="6.4" fill="#1b1b22"/><circle cx="-14.4" cy="-9.6" r="2" fill="#e0453a"/><circle cx="14.4" cy="-9.6" r="2" fill="#e0453a"/>${doodleFace('#f8d9bf')}<path d="M-18 -4Q-17 -19 0 -19Q17 -19 18 -4Q12 -11 6 -8Q3 -12 0 -9Q-4 -12 -7 -8Q-12 -11 -18 -4Z" fill="#1b1b22"/>`,
  mail: `${doodleFace('#dfa77a', { grin: 1 })}<path d="M-17 -6Q-16 -19 0 -19.4Q16 -19 17 -6Q10 -12 0 -11.6Q-10 -12 -17 -6Z" fill="#1b1b22"/>`,
  jarjit: `${doodleFace('#c98e64')}<path d="M-18.4 -3Q-19 -21 0 -21Q19 -21 18.4 -3Q12 -10 0 -10Q-12 -10 -18.4 -3Z" fill="#e8892f" stroke="${NV}" stroke-width="1.4"/><circle cx="0" cy="-21.6" r="4.8" fill="#e8892f" stroke="${NV}" stroke-width="1.4"/>`,
  ehsan: `${doodleFace('#f3caa4', { w: 20.6, h: 18 })}<path d="M-19 -5Q-18 -19 1 -18.6Q18 -18.4 19.4 -6Q13 -14 4 -12.6L3 -9Q-4 -13 -19 -5Z" fill="#2a2018"/>`,
  fizi: `${doodleFace('#e8b48c', { grin: 1 })}<path d="M-18 -6Q-17 -20 0 -20.4Q17 -20 18 -6Z" fill="#3b7bd1" stroke="${NV}" stroke-width="1.4"/><path d="M14 -9H27Q27 -4 18 -4" fill="#3b7bd1" stroke="${NV}" stroke-width="1.4"/>`,
  kakros: `<path d="M-20 18Q-24 -20 0 -21Q24 -20 20 18Q16 6 15 -4H-15Q-16 6 -20 18Z" fill="#2a2018"/>${doodleFace('#f1c39b')}<path d="M-17.4 -5Q-16 -19 0 -19.6Q16 -19 17.4 -5Q10 -15 -2 -12Q-10 -10 -17.4 -5Z" fill="#2a2018"/>`,
  opah: `<circle cx="0" cy="-21" r="7" fill="#c9c9cf" stroke="${NV}" stroke-width="1.3"/>${doodleFace('#e6b38e', { glasses: 1 })}<path d="M-17.6 -4Q-16 -19 0 -19.4Q16 -19 17.6 -4Q11 -12 0 -12.6Q-11 -12 -17.6 -4Z" fill="#c9c9cf" stroke="${NV}" stroke-width="1"/>`,
  susanti: `<path d="M-19.6 14Q-23 -20 0 -21Q23 -20 19.6 14Q16 2 16 -6H-16Q-16 2 -19.6 14Z" fill="#3a2a22"/>${doodleFace('#e8b48c')}<path d="M-17 -7Q-15 -19 0 -19.6Q15 -19 17 -7Q8 -13 0 -12.4Q-8 -13 -17 -7Z" fill="#3a2a22"/><path d="M-15.6 -10.4Q0 -17.6 15.6 -10.4" fill="none" stroke="#e0453a" stroke-width="2.6" stroke-linecap="round"/>`
};

const POS = [
  ['upin', 4, 4, -8, 6, 1],
  ['opah', 19, 10, 6, 7, 13],
  ['meimei', 11, 34, -5, 8, 64],
  ['ipin', 4, 58, 7, 17, 92],
  ['susanti', 4, 84, -4, 5, 78],
  ['jarjit', 96, 4, 8, 94, 1],
  ['fizi', 81, 10, 5, 93, 13],
  ['kakros', 89, 34, -9, 92, 64],
  ['ehsan', 96, 58, -6, 95, 78],
  ['mail', 96, 84, 10, 83, 92]
];

export function initContactAndChrome(profile, works, galleryApi) {
  const fine = isFinePointer();
  const reduce = prefersReducedMotion();

  const leadEl = $('#contactLead');
  if (leadEl && profile.contactCopy) {
    leadEl.textContent = profile.contactCopy;
  }

  // Doodle stickers around "let's talk"
  const ci = $('#contact .contact-in');
  if (ci) {
    const box = document.createElement('div');
    box.className = 'stickers';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = POS.map(
      ([k, x, y, r, mx, my], i) =>
        `<span class="stk" style="--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%;--r:${r}deg;--i:${i}"><svg viewBox="-30 -30 60 60">${GANG[k]}</svg></span>`
    ).join('');
    ci.prepend(box);
    new IntersectionObserver(
      (es, o) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            box.classList.add('in');
            o.disconnect();
          }
        }),
      { threshold: 0.25 }
    ).observe(ci);
  }

  // Footer project index
  const footIdx = $('#footIdx');
  if (footIdx && galleryApi) {
    footIdx.innerHTML = works
      .map((w) => `<button type="button" data-id="${w.id}" data-cursor="${w.title.toLowerCase()}" aria-label="Open ${w.title}">${w.n}</button>`)
      .join('');
    $$('button', footIdx).forEach((btn) =>
      btn.addEventListener('click', () => galleryApi.openWork(btn.dataset.id))
    );
  }

  // Magnetic buttons
  if (fine && !reduce) {
    $$('.mag').forEach((b) => {
      b.addEventListener('mousemove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      b.addEventListener('mouseleave', () => {
        b.style.transform = '';
      });
    });
  }

  // Custom desktop cursor
  const cur = $('.cursor');
  const dot = $('.cursor-dot');
  const ring = $('.cursor-ring');
  const ringT = $('.cursor-ring em');
  if (fine && cur && dot && ring && ringT) {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    window.addEventListener('mousedown', () => cur.classList.add('down'));
    window.addEventListener('mouseup', () => cur.classList.remove('down'));
    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest('a, button, [data-cursor]');
      cur.classList.toggle('hover', !!t);
      const lab = t?.dataset.cursor || '';
      cur.classList.toggle('label', !!lab);
      ringT.textContent = lab;
    });
  }

  // Scroll progress line
  const bar = $('.progress i');
  if (bar) {
    const updateBar = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    window.addEventListener('scroll', updateBar, { passive: true });
    window.addEventListener('resize', updateBar);
    updateBar();
  }

  // Active nav highlight & reveal observer
  const revealIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          e.target.dispatchEvent(new Event('revealed'));
          revealIO.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  $$('.reveal').forEach((el) => revealIO.observe(el));

  const navIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          $$('.nav a').forEach((a) => {
            a.classList.toggle('on', a.getAttribute('href') === `#${e.target.id}`);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  $$('section.sec').forEach((s) => navIO.observe(s));
}
