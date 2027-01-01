import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { $, $$, assetUrl, bindImageFallback, prefersReducedMotion } from './utils.js';

gsap.registerPlugin(Draggable);

const BADGE_SVGS = {
  cad: `<svg viewBox="0 0 48 48" width="28" height="28"><rect width="48" height="48" rx="10" fill="#a61d24"/><text x="24" y="30" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="15" font-weight="700" fill="#fff">CAD</text></svg>`,
  navis: `<svg viewBox="0 0 48 48" width="28" height="28"><rect width="48" height="48" rx="10" fill="#2c6f3e"/><text x="24" y="30" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="16" font-weight="700" fill="#fff">NW</text></svg>`,
  scan: `<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="#fff" stroke-width="2.6"><rect width="48" height="48" rx="10" fill="#132339" stroke="none"/><circle cx="17" cy="18" r="2.2" fill="#d1e7f8" stroke="none"/><circle cx="26" cy="15" r="2" fill="#d1e7f8" stroke="none"/><circle cx="32" cy="22" r="2.4" fill="#d1e7f8" stroke="none"/><circle cx="21" cy="28" r="2" fill="#d1e7f8" stroke="none"/><path d="M12 34L24 22L36 34" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  lod: `<svg viewBox="0 0 48 48" width="28" height="28"><rect width="48" height="48" rx="10" fill="#4a1220"/><text x="24" y="23" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="10" font-weight="700" fill="#d1e7f8">LOD</text><text x="24" y="36" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="13" font-weight="700" fill="#fff">350</text></svg>`,
  twin: `<svg viewBox="0 0 48 48" width="28" height="28"><rect width="48" height="48" rx="10" fill="#1a2c44"/><text x="24" y="30" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="15" font-weight="700" fill="#d1e7f8">TM</text></svg>`,
  clash: `<svg viewBox="0 0 48 48" width="28" height="28" fill="none"><rect width="48" height="48" rx="10" fill="#4a1220"/><circle cx="20" cy="24" r="8" stroke="#fff" stroke-width="2.6"/><circle cx="28" cy="24" r="8" stroke="#d1e7f8" stroke-width="2.6"/></svg>`,
  walk: `<svg viewBox="0 0 48 48" width="28" height="28" fill="none"><rect width="48" height="48" rx="10" fill="#132339"/><polygon points="18,15 35,24 18,33" fill="#d1e7f8"/></svg>`,
  docs: `<svg viewBox="0 0 48 48" width="28" height="28"><rect width="48" height="48" rx="10" fill="#55657c"/><text x="24" y="23" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="11" font-weight="700" fill="#fff">US</text><text x="24" y="35" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="11" font-weight="700" fill="#d1e7f8">UK</text></svg>`,
  mod: `<svg viewBox="0 0 48 48" width="28" height="28" fill="none"><rect width="48" height="48" rx="10" fill="#132339"/><rect x="12" y="14" width="11" height="10" stroke="#fff" stroke-width="2"/><rect x="25" y="14" width="11" height="10" stroke="#d1e7f8" stroke-width="2"/><rect x="12" y="26" width="24" height="10" stroke="#fff" stroke-width="2"/></svg>`
};

export function initAbout(profile, resume) {
  renderIdCard(profile);
  renderResume(profile, resume);
  initLanyardPhysics();
}

function renderIdCard(profile) {
  const inner = $('#idCardInner');
  if (!inner) return;
  inner.innerHTML = `
    <div class="id-front">
      <div class="id-top">
        <span class="id-slot"></span>
        <img src="${assetUrl(profile.logo)}" alt="Chinmay Chaware monogram" />
        <span class="id-brand">${profile.wordmarkRegular}<b>${profile.wordmarkBold}</b></span>
      </div>
      <div class="id-photo">
        <img src="${assetUrl(profile.portrait)}" alt="${profile.portraitAlt}" draggable="false" />
      </div>
      <p class="id-name">${profile.name.toUpperCase()}</p>
      <p class="id-role">${profile.rolePrimary}<br>${profile.roleSecondary}</p>
      <div class="id-rows">
        <span>based in</span><b>${profile.location}</b>
        <span>open to</span><b>${profile.availability}</b>
      </div>
      <div class="id-foot">
        <i class="id-bars"></i>
        <span>${profile.idCode}</span>
        <em>tap to flip ↻</em>
      </div>
    </div>
    <div class="id-back">
      <div class="id-top">
        <span class="id-slot"></span>
        <span class="id-brand">say <b>hello</b></span>
      </div>
      <ul class="id-contact">
        <li><span>email</span><a href="mailto:${profile.links.email}">${profile.links.email}</a></li>
        <li><span>phone / whatsapp</span><a href="${profile.links.phoneHref}">${profile.links.phone}</a></li>
        <li><span>location</span><b>${profile.location}</b></li>
        <li><span>relocation</span><b>${profile.relocation} · ${profile.noticePeriod} notice</b></li>
      </ul>
      <a class="id-cv" href="${assetUrl(profile.cvUrl)}" target="_blank" rel="noopener" download>Download CV ↓</a>
      <div class="id-foot">
        <i class="id-bars"></i>
        <span>let's talk</span>
        <em>flip back ↺</em>
      </div>
    </div>
  `;
  const portraitImg = $('.id-photo img', inner);
  bindImageFallback(portraitImg, 'portrait-placeholder');
}

function renderResume(profile, resume) {
  const promptEl = $('#introPrompt');
  if (promptEl) promptEl.textContent = profile.introPrompt;

  const bioEl = $('#bioContainer');
  if (bioEl) {
    bioEl.innerHTML = profile.bio.map((p) => `<p>${p}</p>`).join('');
  }

  const cvEl = $('#cvContainer');
  if (cvEl) {
    const eduHtml = resume.education
      .map(
        (e) =>
          `<p>${e.degree}<br><span>${e.institution} (${e.period})${e.note ? ` · ${e.note}` : ''}</span></p>`
      )
      .join('');
    const awardHtml = resume.awards
      .map((a) => `<p>${a.title}<br><span>${a.detail}</span></p>`)
      .join('');
    const expHtml = resume.experience
      .map(
        (ex) => `
          <div class="exp-item">
            <p><strong>${ex.org}</strong>: ${ex.role}<br><span>${ex.location} (${ex.period})</span></p>
            ${
              ex.highlights?.length
                ? `<ul class="exp-list">${ex.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>`
                : ''
            }
          </div>
        `
      )
      .join('');
    const leadHtml = resume.leadership
      .map((l) => `<p>${l.org}: ${l.role}<br><span>${l.period}</span></p>`)
      .join('');

    cvEl.innerHTML = `
      <div class="cv-col">
        <h4>Education &amp; Certifications</h4>
        ${eduHtml}
        <h4>Achievements</h4>
        ${awardHtml}
        <h4>Languages</h4>
        <p>${resume.languages.join(' · ')}</p>
        <h4>Coordination Highlights</h4>
        ${leadHtml}
      </div>
      <div class="cv-col">
        <h4>Professional Experience</h4>
        ${expHtml}
      </div>
    `;
  }

  const toolsEl = $('#toolsContainer');
  if (toolsEl) {
    toolsEl.innerHTML = resume.skills
      .map((group) => {
        const logosHtml = group.tools
          .map((tool, i) => {
            const icon = tool.svg
              ? `<span class="lg-t lg-svg">${BADGE_SVGS[tool.svg] || ''}</span>`
              : `<span class="lg-t lg-img ${tool.cls}"><img src="${assetUrl(tool.logo)}" alt="" loading="lazy" draggable="false" /></span>`;
            return `<button class="lg" type="button" style="--i:${i}" aria-label="${tool.name}: ${tool.usage}">
              ${icon}
              <span class="lg-pop" role="tooltip"><b>${tool.name}</b>${tool.usage}</span>
            </button>`;
          })
          .join('');

        const tagsHtml = group.tags
          ? `<ul class="tags">${group.tags.map((t) => `<li>${t}</li>`).join('')}</ul>`
          : '';

        return `<h4>${group.group}</h4><div class="logos">${logosHtml}</div>${tagsHtml}`;
      })
      .join('');

    $$('.lg', toolsEl).forEach((btn) => {
      const fit = () => {
        const pop = $('.lg-pop', btn);
        if (!pop) return;
        pop.style.setProperty('--dx', '0px');
        const r = pop.getBoundingClientRect();
        const pad = 10;
        let dx = 0;
        if (r.left < pad) dx = pad - r.left;
        else if (r.right > window.innerWidth - pad) dx = window.innerWidth - pad - r.right;
        pop.style.setProperty('--dx', `${dx}px`);
      };
      btn.addEventListener('mouseenter', fit);
      btn.addEventListener('focus', fit);
      btn.addEventListener('click', () => {
        const on = !btn.classList.contains('show');
        $$('.lg.show', toolsEl).forEach((x) => x.classList.remove('show'));
        if (on) {
          btn.classList.add('show');
          fit();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.lg')) {
        $$('.lg.show').forEach((x) => x.classList.remove('show'));
      }
    });
  }
}

function initLanyardPhysics() {
  const zone = $('#lanyard');
  if (!zone) return;
  const reduce = prefersReducedMotion();
  const rig = $('.lanyard', zone);
  const card = $('.idcard', zone);
  if (!rig || !card) return;

  let th = 0;
  let w = 0;
  let ph = 0;
  let w2 = 0;
  let y = reduce ? 0 : -460;
  let vy = 0;
  let running = false;
  let dragging = false;
  let dropped = reduce;
  let last = 0;

  const K = 26;
  const C = 1.6;
  const K2 = 60;
  const C2 = 4.2;
  const KY = 70;
  const CY = 11;

  const draw = () => {
    rig.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${th.toFixed(4)}rad)`;
    card.style.transform = `rotate(${ph.toFixed(4)}rad)`;
  };

  const step = (t) => {
    const dt = Math.min(0.033, (t - (last || t)) / 1000) || 0.016;
    last = t;
    if (!dragging) {
      const a = -K * Math.sin(th) - C * w;
      w += a * dt;
      th += w * dt;
    }
    const a2 = -K2 * ph - C2 * w2 - (dragging ? 0 : -K * Math.sin(th) - C * w) * 0.35;
    w2 += a2 * dt;
    ph += w2 * dt;
    if (dropped) {
      const ay = -KY * y - CY * vy;
      vy += ay * dt;
      y += vy * dt;
    }
    draw();

    const calm =
      Math.abs(th) < 0.0008 &&
      Math.abs(w) < 0.0008 &&
      Math.abs(ph) < 0.0008 &&
      Math.abs(w2) < 0.0008 &&
      Math.abs(y) < 0.3 &&
      Math.abs(vy) < 0.3;

    if (calm && !dragging) {
      running = false;
      last = 0;
      th = w = ph = w2 = 0;
      y = dropped ? 0 : y;
      draw();
      return;
    }
    requestAnimationFrame(step);
  };

  const kick = () => {
    if (!running && !reduce) {
      running = true;
      requestAnimationFrame(step);
    }
  };

  draw();

  new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          dropped = true;
          vy = 0;
          w = 1.15;
          kick();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.2 }
  ).observe(zone);

  const flip = () => {
    const on = !card.classList.contains('flipped');
    card.classList.toggle('flipped', on);
    card.setAttribute('aria-pressed', String(on));
    w += on ? 0.55 : -0.55;
    w2 += on ? -2.4 : 2.4;
    kick();
  };

  const proxy = document.createElement('div');
  let lastAngle = 0;
  let lastTime = 0;

  const getAnchor = () => {
    const r = zone.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top };
  };

  Draggable.create(proxy, {
    trigger: card,
    type: 'x,y',
    allowNativeTouchScrolling: true,
    onPress(e) {
      if (e.target && e.target.closest('a')) return;
      dragging = true;
      lastAngle = th;
      lastTime = performance.now();
      kick();
    },
    onDrag(e) {
      card.classList.add('grab');
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const anchor = getAnchor();
      const angle = Math.max(
        -1.1,
        Math.min(1.1, -Math.atan2(clientX - anchor.x, Math.max(40, clientY - anchor.y)))
      );
      const now = performance.now();
      w = (angle - lastAngle) / Math.max(0.008, (now - lastTime) / 1000);
      lastAngle = angle;
      lastTime = now;
      th = angle;
      gsap.set(proxy, { x: 0, y: 0 });
    },
    onRelease() {
      dragging = false;
      card.classList.remove('grab');
      kick();
    },
    onClick(e) {
      if (e.target && e.target.closest('a')) return;
      flip();
    }
  });

  card.addEventListener('keydown', (e) => {
    if (e.target !== card) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flip();
    }
  });

  let mx = null;
  zone.addEventListener('pointermove', (e) => {
    if (dragging || e.pointerType !== 'mouse') return;
    if (mx != null) {
      w += (e.clientX - mx) * 0.004;
      kick();
    }
    mx = e.clientX;
  });
  zone.addEventListener('pointerleave', () => {
    mx = null;
  });

  let lastScrollY = window.scrollY;
  window.addEventListener(
    'scroll',
    () => {
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (!dropped) return;
      const r = zone.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      w2 += Math.max(-0.6, Math.min(0.6, delta * 0.012));
      kick();
    },
    { passive: true }
  );
}
