import { $, $$, assetUrl, bindImageFallback, prefersReducedMotion } from './utils.js';

const formatViews = (n) =>
  n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(/\.0$/, '')}M` : `${Math.round(n / 1e3)}K`;

export function initContentPanel(stats, videos) {
  const introEl = $('#contentIntro');
  const statsGrid = $('#statsGrid');
  const legendEl = $('#chartLegend');
  const chartEl = $('#chart');
  const pillarBar = $('#pillarBar');
  const pillarResults = $('#pillarResults');
  const reelsEl = $('#reels');
  const reduce = prefersReducedMotion();

  if (introEl) introEl.textContent = stats.intro;

  if (statsGrid) {
    statsGrid.innerHTML = stats.counters
      .map(
        (c) => `
      <div>
        <b data-count="${c.value}" data-suf="${c.suffix}" class="${c.accent === 'maroon' ? 'm' : ''}">0</b>
        <span>${c.label}</span>
      </div>
    `
      )
      .join('');

    const revealWrap = statsGrid.closest('.reveal');
    const runCounters = () => {
      $$('[data-count]', statsGrid).forEach((el) => {
        if (el.dataset.done) return;
        el.dataset.done = '1';
        const end = Number(el.dataset.count);
        const suf = el.dataset.suf || '';
        const dec = String(end).includes('.') ? 1 : 0;
        const dur = reduce ? 0 : 1500;
        const t0 = performance.now();
        const step = (t) => {
          const p = dur ? Math.min(1, (t - t0) / dur) : 1;
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${(end * eased).toFixed(dec)}${suf}`;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };
    revealWrap?.addEventListener('revealed', runCounters);
  }

  if (legendEl) {
    legendEl.innerHTML = stats.legend
      .map((l) => `<span><i class="c${l.id}"></i>${l.label}</span>`)
      .join('');
  }

  if (chartEl && videos.topVideos?.length) {
    const colVars = ['var(--navy)', 'var(--maroon)', 'var(--sky-bar)'];
    const maxViews = videos.topVideos[0].views;
    chartEl.innerHTML = videos.topVideos
      .map(
        (d) => `
      <div class="row">
        <div class="t">${d.title}<small>${d.platform}</small></div>
        <div class="track">
          <div class="fill" data-w="${((d.views / maxViews) * 86).toFixed(1)}" style="background:${colVars[d.category]}">
            <b>${formatViews(d.views)}</b>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    const chartWrap = chartEl.closest('.reveal');
    chartWrap?.addEventListener('revealed', () => {
      $$('.fill', chartEl).forEach((f, i) => {
        setTimeout(() => {
          f.style.width = `${f.dataset.w}%`;
        }, i * 85);
      });
    });
  }

  // Interactive Content Pillars
  if (pillarBar && pillarResults) {
    const allItems = [...(videos.topVideos || []), ...(videos.favourites || [])];
    const uniqueByUrl = new Map();
    allItems.forEach((item) => {
      if (!uniqueByUrl.has(item.url)) uniqueByUrl.set(item.url, item);
    });
    const videoPool = [...uniqueByUrl.values()];

    let activePillar = null;
    pillarBar.innerHTML = stats.pillars
      .map(
        (p) =>
          `<button class="pillar-btn" type="button" data-pillar="${p.id}" aria-pressed="false">${p.label}</button>`
      )
      .join('');

    const renderPillarVideos = (pillar) => {
      if (activePillar === pillar) {
        activePillar = null;
        pillarResults.hidden = true;
        pillarResults.innerHTML = '';
        $$('.pillar-btn', pillarBar).forEach((b) => {
          b.classList.remove('on');
          b.setAttribute('aria-pressed', 'false');
        });
        return;
      }
      activePillar = pillar;
      $$('.pillar-btn', pillarBar).forEach((b) => {
        const on = b.dataset.pillar === pillar;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      const matches = videoPool.filter((v) => v.pillar === pillar);
      pillarResults.hidden = false;
      pillarResults.innerHTML = matches
        .map(
          (v) => `
        <a class="pillar-card" href="${v.url}" target="_blank" rel="noopener" data-cursor="watch">
          <img src="${assetUrl(v.thumb)}" alt="${v.title}" loading="lazy" />
          <span><b>${typeof v.views === 'number' ? formatViews(v.views) : v.views} views</b>${v.title}</span>
        </a>
      `
        )
        .join('');
      $$('img', pillarResults).forEach((im) => bindImageFallback(im, im.alt));
    };

    $$('.pillar-btn', pillarBar).forEach((btn) => {
      btn.addEventListener('click', () => renderPillarVideos(btn.dataset.pillar));
    });
  }

  // 3D Reels Carousel ("01 · some favourites")
  if (reelsEl && videos.favourites?.length) {
    const stage = $('.rl-stage', reelsEl);
    const numEl = $('.rl-num', reelsEl);
    const viewsEl = $('.rl-views b', reelsEl);
    const items = videos.favourites;

    const UI_ICONS = `<span class="rl-ui" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M3 11l18-7-7 18-2-8z"/></svg>
    </span>`;

    stage.innerHTML = items
      .map(
        (s, i) => `
      <a class="rl" href="${s.url}" target="_blank" rel="noopener" data-i="${i}" draggable="false" aria-label="${s.title}, ${s.views} views">
        <span class="rl-scr">
          <img src="${assetUrl(s.thumb)}" alt="${s.title}" loading="lazy" draggable="false" />
          <i class="rl-notch"></i>
          ${UI_ICONS}
          <span class="rl-cap"><b>@kenzozozoy</b><em>▶ ${s.views} views</em></span>
          <i class="rl-play" aria-hidden="true"></i>
        </span>
      </a>
    `
      )
      .join('');

    $$('img', stage).forEach((im) => bindImageFallback(im, im.alt));

    const cards = $$('.rl', stage);
    const total = cards.length;
    let cur = 0;

    function render() {
      cards.forEach((c, i) => {
        let d = i - cur;
        if (d > total / 2) d -= total;
        if (d < -total / 2) d += total;
        const a = Math.abs(d);
        c.style.setProperty('--d', String(d));
        c.style.setProperty('--a', String(a));
        c.classList.toggle('on', d === 0);
        c.classList.toggle('far', a > 2);
        c.tabIndex = d === 0 ? 0 : -1;
        c.setAttribute('aria-hidden', String(a > 2));
      });
      if (numEl) numEl.textContent = String(cur + 1).padStart(2, '0');
      if (viewsEl) viewsEl.textContent = items[cur].views;
    }

    const go = (n) => {
      cur = (n + total) % total;
      render();
    };

    render();

    $('.rl-prev', reelsEl)?.addEventListener('click', () => go(cur - 1));
    $('.rl-next', reelsEl)?.addEventListener('click', () => go(cur + 1));

    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(cur + 1);
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(cur - 1);
      }
    });

    cards.forEach((c) =>
      c.addEventListener('click', (e) => {
        if (stage.dataset.dragged) {
          e.preventDefault();
          return;
        }
        const i = Number(c.dataset.i);
        if (i !== cur) {
          e.preventDefault();
          go(i);
        }
      })
    );

    let x0 = null;
    stage.addEventListener('pointerdown', (e) => {
      x0 = e.clientX;
      stage.dataset.dragged = '';
    });
    stage.addEventListener('pointermove', (e) => {
      if (x0 == null) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 50) {
        go(cur + (dx < 0 ? 1 : -1));
        x0 = e.clientX;
        stage.dataset.dragged = '1';
      }
    });
    window.addEventListener('pointerup', () => {
      x0 = null;
      setTimeout(() => {
        stage.dataset.dragged = '';
      }, 0);
    });

    let lastWheel = 0;
    stage.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
        e.preventDefault();
        const t = Date.now();
        if (t - lastWheel < 320) return;
        if (Math.abs(e.deltaX) > 12) {
          lastWheel = t;
          go(cur + (e.deltaX > 0 ? 1 : -1));
        }
      },
      { passive: false }
    );
  }
}
