import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { $, $$, assetUrl, bindImageFallback, prefersReducedMotion, spacedLetters } from './utils.js';

gsap.registerPlugin(Flip);

const CAT_LABELS = {
  bim: 'bim & scan-to-bim',
  coord: 'mep coordination & clash detection',
  viz: 'visualization & 3d renders',
  standards: 'us/uk standards & documentation'
};

const HEAD_COPY = {
  all: ['2.0', 'all works', 'pick a BIM discipline above to narrow it down'],
  bim: ['2.1', 'bim & scan-to-bim', 'revit modeling, point clouds & lod 350 assemblies'],
  coord: ['2.2', 'mep coordination', 'clash detection, spatial clearances & proficiencies'],
  viz: ['2.3', 'visualization', 'enscape, twinmotion & client walkthroughs'],
  standards: ['2.4', 'us/uk standards', 'working drawings, sanction sets & uk protocols']
};

export function initGallery(works) {
  const workSec = $('#work');
  const wall = $('#wall');
  const wallHead = $('#wallHead');
  const ov = $('#ov');
  const ovIn = $('#ovIn');
  const ovClose = $('#ovClose');
  const reduce = prefersReducedMotion();

  if (!workSec || !wall || !wallHead) return null;

  let currentFilter = 'all';
  let slideIdx = 0;
  let activeGallery = [];

  wall.innerHTML = works
    .map(
      (w) => `
      <button class="print tidy pre" data-cat="${w.category}" data-id="${w.id}" aria-label="Open ${w.title}" data-cursor="open" type="button">
        <span class="p-in">
          <span class="p-img${w.contain ? ' contain' : ''}">
            ${w.award ? `<span class="badge">${w.award}</span>` : ''}
            <img src="${assetUrl(w.thumb)}" alt="${w.title} preview" loading="lazy" style="object-position:${w.pos || 'center'}" />
            <b class="p-n">${w.n}</b>
          </span>
          <span class="p-bar"></span>
          <span class="p-cap"><b>${w.title}</b><em>${w.year}</em></span>
          <span class="p-sub"><i>${CAT_LABELS[w.category]}</i>${w.sub}</span>
        </span>
      </button>
    `
    )
    .join('');

  const prints = $$('.print', wall);
  prints.forEach((p) => {
    const img = $('.p-img img', p);
    bindImageFallback(img, p.dataset.id);
  });

  $$('.pk').forEach((btn) => {
    const f = btn.dataset.f;
    const count = f === 'all' ? works.length : works.filter((w) => w.category === f).length;
    $('em', btn).textContent = String(count);
  });

  function layout(animateFlip = false) {
    const W = wall.clientWidth;
    if (!W) return;
    const cols = W < 560 ? 1 : W < 900 ? 2 : 3;
    const gap = W < 560 ? 22 : 30;
    const pw = (W - gap * (cols - 1)) / cols;
    const ph = pw * 0.75 + 104;

    const state = animateFlip && !reduce ? Flip.getState(prints) : null;
    const visible = prints.filter((p) => currentFilter === 'all' || p.dataset.cat === currentFilter);

    visible.forEach((p, i) => {
      p.classList.remove('gone');
      p.tabIndex = 0;
      p.removeAttribute('aria-hidden');
      p.style.width = `${pw}px`;
      p.style.height = `${ph}px`;
      p.style.setProperty('--x', `${(i % cols) * (pw + gap)}px`);
      p.style.setProperty('--y', `${Math.floor(i / cols) * (ph + gap)}px`);
      p.style.setProperty('--k', `${Math.min(i, 8) * 45}ms`);
    });

    prints
      .filter((p) => !visible.includes(p))
      .forEach((p) => {
        p.classList.add('gone');
        p.tabIndex = -1;
        p.setAttribute('aria-hidden', 'true');
        p.style.setProperty('--k', '0ms');
      });

    wall.style.height = `${Math.max(0, Math.ceil(visible.length / cols) * (ph + gap) - gap)}px`;

    if (state) {
      Flip.from(state, {
        duration: 0.45,
        ease: 'power2.out',
        stagger: 0.02,
        simple: true
      });
    }
  }

  function setHead(cat) {
    const [num, title, sub] = HEAD_COPY[cat];
    wallHead.classList.remove('in');
    $('.gn', wallHead).textContent = num;
    const gt = $('.gt', wallHead);
    gt.textContent = title;
    spacedLetters(gt);
    $('.gsub', wallHead).textContent = sub;
    void wallHead.offsetWidth;
    wallHead.classList.add('in');
  }

  function setFilter(cat, scroll = false, openWall = true) {
    if (!HEAD_COPY[cat]) return;
    currentFilter = cat;

    if (openWall) {
      workSec.classList.remove('b-closed');
    }

    $$('.pk').forEach((btn) => {
      const on = btn.dataset.f === cat;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-selected', String(on));
    });

    $$('.desk-legend button').forEach((b) => {
      b.classList.toggle('on', b.dataset.f === cat);
    });
    $('#deskAllBtn')?.classList.toggle('on', cat === 'all');

    setHead(cat);
    $$('.extra').forEach((el) => {
      const show = el.dataset.for === cat || (cat === 'all' && el.dataset.for === 'coord');
      el.classList.toggle('show', show);
      if (show) {
        $$('.reveal', el).forEach((r) => {
          r.classList.add('in');
          r.dispatchEvent(new Event('revealed'));
        });
      }
    });

    requestAnimationFrame(() => {
      layout(true);
      prints.forEach((p) => p.classList.remove('pre'));
      if (scroll) {
        wallHead.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    });
  }

  function collapseWorks() {
    workSec.classList.add('b-closed');
    $$('.extra').forEach((x) => x.classList.remove('show'));
    $$('.desk-legend button').forEach((b) => b.classList.remove('on'));
    $('#deskAllBtn')?.classList.remove('on');
    $('.desk-wrap')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  $$('.pk').forEach((btn) => {
    btn.addEventListener('click', () => setFilter(btn.dataset.f, false, true));
  });

  $('#wallClose')?.addEventListener('click', collapseWorks);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => layout(false), 120);
  });

  new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          prints.forEach((p) => p.classList.remove('pre'));
          observer.disconnect();
        }
      });
    },
    { threshold: 0.08 }
  ).observe(wall);

  function showSlide(index) {
    if (!activeGallery.length) return;
    slideIdx = (index + activeGallery.length) % activeGallery.length;
    $$('.gal-main img', ovIn).forEach((im, k) => im.classList.toggle('on', k === slideIdx));
    $$('.thumbs button', ovIn).forEach((b, k) => b.classList.toggle('on', k === slideIdx));
    const countEl = $('.gal-count', ovIn);
    if (countEl) countEl.textContent = `${slideIdx + 1} / ${activeGallery.length} · use ← → keys`;
    const capEl = $('.gal-cap b', ovIn);
    if (capEl) capEl.textContent = activeGallery[slideIdx][1] || '';
  }

  const stepSlide = (delta) => showSlide(slideIdx + delta);

  function openWork(id, push = true) {
    const w = works.find((x) => x.id === id);
    if (!w || !ov || !ovIn) return;

    const meta = w.meta.map(([k, v]) => `<span>${k}</span><span>:</span><span>${v}</span>`).join('');
    activeGallery = w.gallery.map((g) => (Array.isArray(g) ? g : [g, '']));
    slideIdx = 0;

    const rightHtml = `
      <div class="gal">
        <div class="gal-main">
          ${activeGallery
            .map(
              (g, i) =>
                `<img src="${assetUrl(g[0])}" alt="${g[1] || `${w.title} image ${i + 1}`}" class="${
                  i ? '' : 'on'
                }" ${i > 1 ? 'loading="lazy"' : ''} />`
            )
            .join('')}
          ${
            activeGallery.length > 1
              ? `<button class="gal-nav p" type="button" aria-label="Previous image">‹</button>
                 <button class="gal-nav n" type="button" aria-label="Next image">›</button>`
              : ''
          }
        </div>
        <div class="thumbs">
          ${activeGallery
            .map(
              (g, i) =>
                `<button class="${i ? '' : 'on'}" type="button" data-i="${i}" aria-label="Image ${i + 1}">
                  <img src="${assetUrl(g[0])}" alt="" loading="lazy" />
                </button>`
            )
            .join('')}
        </div>
        <div class="gal-cap">
          <b>${activeGallery[0]?.[1] || ''}</b>
          <span class="gal-count">1 / ${activeGallery.length} · use ← → keys</span>
        </div>
      </div>
    `;

    ovIn.innerHTML = `
      <div class="ov-info">
        <span class="secnum">${w.n}</span>
        <p class="lbl">${CAT_LABELS[w.category]} - ${w.title}</p>
        ${w.award ? `<span class="ov-award">${w.award}</span>` : ''}
        <h2 class="spaced-title" data-letters>${w.title}</h2>
        <p class="ov-sub">${w.sub}</p>
        <div class="meta">${meta}</div>
        ${w.note ? `<p class="ov-note">${w.note}</p>` : ''}
        <div class="ov-desc">${w.desc.map((p) => `<p>${p}</p>`).join('')}</div>
      </div>
      ${rightHtml}
    `;

    $$('[data-letters]', ovIn).forEach(spacedLetters);
    $$('img', ovIn).forEach((im) => bindImageFallback(im, im.getAttribute('src')));
    $$('.gal-nav', ovIn).forEach((b) =>
      b.addEventListener('click', () => stepSlide(b.classList.contains('n') ? 1 : -1))
    );
    $$('.thumbs button', ovIn).forEach((b) =>
      b.addEventListener('click', () => showSlide(Number(b.dataset.i)))
    );

    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
    ov.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    if (push) {
      window.history.pushState({ w: id }, '', `#work/${id}`);
    }
  }

  function closeOv(pushBack = true) {
    if (!ov || !ov.classList.contains('open')) return;
    ov.classList.remove('open');
    ov.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (pushBack && window.location.hash.startsWith('#work/')) {
      window.history.pushState({}, '', '#work');
    }
  }

  prints.forEach((p) => p.addEventListener('click', () => openWork(p.dataset.id)));
  ovClose?.addEventListener('click', () => closeOv());

  window.addEventListener('keydown', (e) => {
    if (!ov?.classList.contains('open')) return;
    if (e.key === 'Escape') closeOv();
    if (e.key === 'ArrowRight') stepSlide(1);
    if (e.key === 'ArrowLeft') stepSlide(-1);
  });

  let sx = null;
  ov?.addEventListener(
    'touchstart',
    (e) => {
      sx = e.touches[0].clientX;
    },
    { passive: true }
  );
  ov?.addEventListener('touchend', (e) => {
    if (sx == null || !activeGallery.length) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) stepSlide(dx < 0 ? 1 : -1);
    sx = null;
  });

  window.addEventListener('popstate', () => {
    const m = window.location.hash.match(/^#work\/(.+)/);
    if (m) openWork(m[1], false);
    else closeOv(false);
  });

  const initialWork = window.location.hash.match(/^#work\/(.+)/);
  if (initialWork) {
    setFilter('all', false, true);
    openWork(initialWork[1], false);
  } else if (/^#g-(bim|coord|viz|standards)$/.test(window.location.hash)) {
    setFilter(window.location.hash.slice(3), true, true);
  }

  return { setFilter, openWork, showSlide };
}
