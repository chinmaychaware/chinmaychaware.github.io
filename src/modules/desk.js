import { $, $$, assetUrl, isFinePointer, prefersReducedMotion } from './utils.js';

const DESK_META = {
  interior: { n: '2.1', t: 'interior architecture', dev: 'monitor' },
  graphics: { n: '2.2', t: 'graphics & creative design', dev: 'laptop' },
  photo: { n: '2.3', t: 'photography', dev: 'camera' },
  content: { n: '2.4', t: 'content creation', dev: 'osmo' },
  contact: { n: '03', t: 'contact me', dev: 'phone' }
};

function folderHTML(key, works, fine) {
  const meta = DESK_META[key] || { n: '✦', t: 'awards and achievements' };
  let papers = '';
  let count = '';

  if (key === 'contact') {
    const logos = {
      email: `<svg viewBox="0 0 48 48" aria-label="email"><rect x="4" y="10" width="40" height="28" rx="6" fill="#132339"/><path d="M8 15l16 12 16-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      linkedin: `<svg viewBox="0 0 48 48" aria-label="LinkedIn"><rect x="4" y="4" width="40" height="40" rx="8" fill="#0A66C2"/><path fill="#fff" d="M12 19h5.4v17H12zM14.7 10.4a3.1 3.1 0 1 1 0 6.2 3.1 3.1 0 0 1 0-6.2zM20.8 19h5.2v2.3c.8-1.4 2.6-2.8 5.3-2.8 5.6 0 6.7 3.7 6.7 8.5V36h-5.4v-8.1c0-1.9 0-4.4-2.7-4.4s-3.1 2.1-3.1 4.3V36h-5.4z"/></svg>`,
      instagram: `<svg viewBox="0 0 48 48" aria-label="Instagram"><defs><radialGradient id="igG" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/><stop offset=".6" stop-color="#d6249f"/><stop offset=".9" stop-color="#285AEB"/></radialGradient></defs><rect x="4" y="4" width="40" height="40" rx="11" fill="url(#igG)"/><rect x="13" y="13" width="22" height="22" rx="7" fill="none" stroke="#fff" stroke-width="3"/><circle cx="24" cy="24" r="5.4" fill="none" stroke="#fff" stroke-width="3"/><circle cx="31.4" cy="16.6" r="1.8" fill="#fff"/></svg>`
    };
    papers = ['email', 'linkedin', 'instagram']
      .map((t) => `<span class="fp fp-t fp-logo">${logos[t]}</span>`)
      .join('');
    count = 'say hi';
  } else if (key === 'awards') {
    papers = ['achievement', 'finisher', 'experience']
      .map((t) => `<span class="fp fp-c"><i>certificate</i><b>of ${t}</b><em></em></span>`)
      .join('');
    count = '4 folders';
  } else {
    const items = works.filter((w) => w.category === key);
    papers = items
      .slice(0, 3)
      .map((w) => `<img class="fp" src="${assetUrl(w.thumb)}" alt="" />`)
      .join('');
    count = `${items.length} project${items.length > 1 ? 's' : ''}`;
  }

  return `
    <span class="fd-back"></span>
    <span class="fd-papers">${papers}</span>
    <span class="fd-front">
      <span class="fd-lab">*${meta.n} ${meta.t.toUpperCase()}.</span>
      <b class="fd-count">${count}</b>
      <span class="fd-go">${fine ? 'click to open' : 'tap again to open'}</span>
      <i class="fd-arrow" aria-hidden="true">↗</i>
    </span>
  `;
}

export function initDesk({ works, resume, onSelectCategory }) {
  const deskEl = $('#desk');
  if (!deskEl) return;

  const reduce = prefersReducedMotion();
  const fine = isFinePointer();
  const foundSet = new Set();
  const foundEl = $('#deskFound');

  const markFound = (cat) => {
    if (!DESK_META[cat] || foundSet.has(cat)) return;
    foundSet.add(cat);
    if (foundEl) {
      foundEl.innerHTML = `found <b>${foundSet.size}</b> / 5`;
    }
    const legendBtn = $(`.desk-legend button[data-f="${cat}"]`);
    legendBtn?.classList.add('visited');
  };

  const cov = (cat) => works.filter((w) => w.category === cat).map((w) => assetUrl(w.thumb));
  const NV = '#132339';
  const MR = '#4a1220';
  const SK = '#d1e7f8';
  const SL = '#55657c';
  const OAK = '#e4cba2';
  const OAK2 = '#c9a777';

  const pin = (f, x, y) => {
    const num = Object.keys(DESK_META).indexOf(f) + 1;
    return `<g class="d-pin" aria-hidden="true">
      <circle class="d-ping" cx="${x}" cy="${y}" r="13"/>
      <circle cx="${x}" cy="${y}" r="13" fill="${MR}" stroke="#fff" stroke-width="3"/>
      <text x="${x}" y="${y + 4.5}" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">${num}</text>
    </g>`;
  };

  const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="471" rx="${rx}" ry="4" fill="${NV}" opacity=".13"/>`;

  const now = new Date();
  const Y = now.getFullYear();
  const M = now.getMonth();
  const D = now.getDate();
  const first = new Date(Y, M, 1).getDay();
  const days = new Date(Y, M + 1, 0).getDate();
  const MON = now.toLocaleString('en-AU', { month: 'long' }).toUpperCase();

  let cal = '';
  ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach((d, i) => {
    cal += `<text x="${112 + i * 22}" y="120" font-size="9" font-weight="700" fill="${SL}" text-anchor="middle">${d}</text>`;
  });
  for (let d = 1; d <= days; d++) {
    const k = first + d - 1;
    const cx = 112 + (k % 7) * 22;
    const cy = 140 + Math.floor(k / 7) * 21;
    const today = d === D;
    cal +=
      (today ? `<circle class="d-today" cx="${cx}" cy="${cy - 3.5}" r="9.5" fill="${MR}"/>` : '') +
      `<text x="${cx}" y="${cy}" font-size="10" text-anchor="middle" fill="${today ? '#fff' : NV}" font-weight="${today ? 700 : 400}">${d}</text>`;
  }

  const ticks = [...Array(12)]
    .map(
      (_, i) =>
        `<line x1="0" y1="-31" x2="0" y2="${i % 3 ? -28 : -25}" stroke="${NV}" stroke-width="${
          i % 3 ? 1.5 : 2.6
        }" transform="rotate(${i * 30})"/>`
    )
    .join('');

  const upin = `<g transform="translate(305 147)"><g class="d-upin">
    <g transform="translate(-14 4)"><circle r="8.5" fill="#f3c9a2" stroke="${NV}" stroke-width="1.2"/><circle cx="-8.6" cy="1" r="2.2" fill="#f3c9a2" stroke="${NV}" stroke-width="1"/><circle cx="8.6" cy="1" r="2.2" fill="#f3c9a2" stroke="${NV}" stroke-width="1"/><circle cx="-3" cy="0" r="1.2" fill="${NV}"/><circle cx="3" cy="0" r="1.2" fill="${NV}"/><path d="M-3.2 3.6Q0 6.6 3.2 3.6" fill="none" stroke="${NV}" stroke-width="1.1" stroke-linecap="round"/></g>
    <g><circle r="8.5" fill="#f3c9a2" stroke="${NV}" stroke-width="1.2"/><circle cx="-8.6" cy="1" r="2.2" fill="#f3c9a2" stroke="${NV}" stroke-width="1"/><circle cx="8.6" cy="1" r="2.2" fill="#f3c9a2" stroke="${NV}" stroke-width="1"/><path d="M0 -8.4Q-1 -14 3 -15.6" fill="none" stroke="${NV}" stroke-width="1.2" stroke-linecap="round"/><circle cx="-3" cy="0" r="1.2" fill="${NV}"/><circle cx="3" cy="0" r="1.2" fill="${NV}"/><path d="M-3.2 3.6Q0 6.6 3.2 3.6" fill="none" stroke="${NV}" stroke-width="1.1" stroke-linecap="round"/></g>
  </g></g>`;

  const ip = cov('interior');
  const gp = cov('graphics');
  const trophyPath = (() => {
    let d = '';
    for (let k = 0; k <= 40; k++) {
      const a = (k / 40) * Math.PI * 2;
      const r = k % 2 ? 1 : 1.16;
      d += `${k ? 'L' : 'M'}${(723 + Math.cos(a) * 27 * r).toFixed(1)} ${(382 + Math.sin(a) * 6.4 * r).toFixed(1)} `;
    }
    return `${d}Z`;
  })();

  deskEl.innerHTML = `
    <svg viewBox="0 0 1200 720" role="group" aria-label="Interactive creative desk. Point at the monitor, laptop, camera, gimbal or phone." font-family="Montserrat, sans-serif">
      <defs>
        <clipPath id="cMon"><rect x="334" y="164" width="332" height="200" rx="3"/></clipPath>
        <clipPath id="cLap"><rect x="782" y="318" width="166" height="112" rx="2"/></clipPath>
        <clipPath id="cTro"><path d="M699 459 C702 442 711 433 712 420 C713 405 701 396 696 383 L750 381 C743 394 729 404 728 420 C728 434 737 443 741 459 Z"/></clipPath>
        <linearGradient id="gLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SK}" stop-opacity=".6"/><stop offset="1" stop-color="${SK}" stop-opacity="0"/></linearGradient>
        <linearGradient id="gTro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6ddcb"/><stop offset=".42" stop-color="#fcfaf5"/><stop offset="1" stop-color="#d9cfba"/></linearGradient>
      </defs>

      <line x1="0" y1="704" x2="1200" y2="704" stroke="#d6dfea" stroke-width="2"/>
      <ellipse cx="520" cy="706" rx="360" ry="12" fill="${SK}" opacity=".55"/>

      <g class="d-wall">
        <g class="d-cal" transform="translate(-58 0)">
          <rect x="94" y="66" width="180" height="${Math.ceil((first + days) / 7) * 21 + 82}" rx="4" fill="#fff" stroke="#d6dfea" stroke-width="2"/>
          <rect x="94" y="66" width="180" height="30" rx="4" fill="${MR}"/>
          <text x="184" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" letter-spacing="2.4">${MON} ${Y}</text>
          <circle cx="130" cy="66" r="4" fill="none" stroke="${SL}" stroke-width="2.4"/>
          <circle cx="238" cy="66" r="4" fill="none" stroke="${SL}" stroke-width="2.4"/>
          ${cal}
        </g>
        <g transform="translate(-48 8) rotate(-6 320 178)">
          <rect x="290" y="148" width="64" height="60" fill="#f6e7a8"/>
          <text x="298" y="168" font-size="9.5" font-weight="700" fill="${NV}">to do:</text>
          <text x="298" y="183" font-size="9" fill="${NV}">design ✦</text>
          <text x="298" y="197" font-size="9" fill="${NV}">film ✦ edit</text>
        </g>
        ${upin}
        <line x1="772" y1="0" x2="772" y2="96" stroke="${NV}" stroke-width="2"/>
        <polygon class="d-beam" points="746,128 798,128 900,470 640,470" fill="url(#gLight)"/>
        <path d="M744 128 L754 96 L790 96 L800 128 Z" fill="${NV}"/>
        <ellipse cx="772" cy="128" rx="20" ry="3" fill="#fff6d6"/>
        <g class="d-clock" transform="translate(900 152)">
          <circle r="38" fill="#fff" stroke="${NV}" stroke-width="5"/>${ticks}
          <line class="hh" x1="0" y1="4" x2="0" y2="-16" stroke="${NV}" stroke-width="4" stroke-linecap="round"/>
          <line class="mh" x1="0" y1="5" x2="0" y2="-25" stroke="${NV}" stroke-width="2.6" stroke-linecap="round"/>
          <line class="sh" x1="0" y1="7" x2="0" y2="-28" stroke="${MR}" stroke-width="1.4" stroke-linecap="round"/>
          <circle r="3" fill="${MR}"/>
        </g>
        <text class="d-time" x="900" y="208" text-anchor="middle" font-size="10" letter-spacing="1.5" fill="${SL}"></text>
        <g class="d-cert">
          <rect x="984" y="92" width="168" height="122" fill="#fff" stroke="${NV}" stroke-width="6"/>
          <rect x="993" y="101" width="150" height="104" fill="#fbf7ec"/>
          <rect x="999" y="107" width="138" height="92" fill="none" stroke="${MR}" stroke-width="1.2"/>
          <rect x="1002" y="110" width="132" height="86" fill="none" stroke="${MR}" stroke-width=".5"/>
          <text x="1068" y="122" text-anchor="middle" font-size="5.2" letter-spacing="1.2" fill="${SL}">THIS IS TO CERTIFY THAT</text>
          <text x="1068" y="136" text-anchor="middle" font-size="9" font-style="italic" font-weight="600" fill="${MR}">Kenza Madeline Karly</text>
          <line x1="1032" y1="139" x2="1104" y2="139" stroke="${SL}" stroke-width=".5"/>
          <text x="1068" y="149" text-anchor="middle" font-size="5" fill="${SL}">has been admitted to the degree of</text>
          <text x="1068" y="162" text-anchor="middle" font-size="7.6" font-weight="700" letter-spacing=".6" fill="${NV}">BACHELOR OF DESIGN</text>
          <text x="1068" y="172" text-anchor="middle" font-size="5.6" font-weight="600" fill="${NV}">(Honours) · Interior Architecture</text>
          <text x="1068" y="186" text-anchor="middle" font-size="5" letter-spacing=".8" fill="${SL}">GRADUATION · 2026</text>
          <path d="M1116 182 l-5 14 l5 -4 l4 5 z M1124 182 l5 14 l-5 -4 l-4 5 z" fill="${MR}"/>
          <circle cx="1120" cy="180" r="9" fill="#c9a24a"/>
          <circle cx="1120" cy="180" r="6" fill="none" stroke="#fff" stroke-width=".8"/>
        </g>
      </g>

      <path d="M100 490 L84 704 M100 490 L116 704 M1100 490 L1084 704 M1100 490 L1116 704" stroke="${NV}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="860" y="490" width="200" height="128" rx="6" fill="#46566c"/>
      <rect x="868" y="494" width="184" height="58" rx="3" fill="#0b1626"/>
      <rect x="864" y="556" width="192" height="58" rx="4" fill="${SL}"/><rect x="940" y="580" width="40" height="7" rx="3.5" fill="${SK}"/>
      <g class="d-drawer" tabindex="0" role="button" aria-label="Open the drawer: awards and achievements" data-cursor="open">
        <rect x="864" y="494" width="192" height="58" rx="4" fill="${SL}"/><rect x="940" y="518" width="40" height="7" rx="3.5" fill="${SK}"/>
        <g class="d-tag">
          <path d="M1001 492 L1008 552 L1013 552 L1010 492 Z" fill="${MR}"/><path d="M1025 492 L1018 552 L1013 552 L1016 492 Z" fill="${NV}"/>
          <circle cx="1013" cy="566" r="16" fill="#c9a24a"/><circle cx="1013" cy="566" r="12" fill="#ddb95e" stroke="#b08a34" stroke-width="1"/>
          <text x="1013" y="564" text-anchor="middle" font-size="6.6" font-weight="700" fill="${NV}">open</text>
          <text x="1013" y="572" text-anchor="middle" font-size="6.6" font-weight="700" fill="${NV}">me ✦</text>
        </g>
      </g>
      <rect x="40" y="470" width="1120" height="9" rx="3" fill="${OAK}"/><rect x="40" y="478" width="1120" height="12" rx="2" fill="${OAK2}"/>

      <g class="d-gym">
        <rect x="300" y="663" width="330" height="6" rx="3" fill="#8a96a8"/>
        <rect x="312" y="630" width="18" height="74" rx="5" fill="${NV}"/><rect x="331" y="643" width="11" height="48" rx="4" fill="${MR}"/><rect x="344" y="658" width="7" height="16" rx="2" fill="${SK}"/>
        <rect x="600" y="630" width="18" height="74" rx="5" fill="${NV}"/><rect x="588" y="643" width="11" height="48" rx="4" fill="${MR}"/><rect x="579" y="658" width="7" height="16" rx="2" fill="${SK}"/>
        <ellipse cx="465" cy="705" rx="180" ry="4" fill="${NV}" opacity=".12"/>
      </g>
      <g class="d-shoes">
        <path d="M670 703 L670 690 Q672 682 682 684 L694 688 Q708 690 716 696 Q722 700 720 703 Z" fill="${MR}"/><path d="M668 703 H722" stroke="#fff" stroke-width="3"/>
        <path d="M724 703 L724 691 Q726 683 736 685 L748 689 Q762 691 770 697 Q776 701 774 703 Z" fill="${NV}"/><path d="M722 703 H776" stroke="#fff" stroke-width="3"/>
      </g>

      ${shadow(100, 34)}${shadow(212, 82)}${shadow(500, 80)}${shadow(630, 26)}${shadow(720, 30)}${shadow(864, 112)}${shadow(1014, 16)}${shadow(1094, 32)}

      <g class="d-plant">
        <path d="M70 470 L76 418 L124 418 L130 470 Z" fill="${MR}"/>
        <path d="M100 418 C92 380 70 370 58 352 C82 356 98 372 100 400 C102 368 112 342 138 330 C128 352 108 372 102 418 Z" fill="#7f9c84"/>
        <path d="M98 418 C86 396 80 388 66 386 C82 380 96 392 101 410" fill="#9fb8a2"/>
        <path d="M104 416 C112 392 128 386 142 390 C128 394 116 402 108 418" fill="#6d8a72"/>
      </g>

      <rect x="134" y="446" width="156" height="24" rx="2" fill="${NV}"/><rect x="144" y="428" width="138" height="18" rx="2" fill="${SK}"/><rect x="138" y="414" width="146" height="14" rx="2" fill="${MR}"/>
      <text x="152" y="462" font-size="10.5" font-weight="700" fill="#fff" letter-spacing="1.6">AS 1428.1</text>
      <text x="152" y="441" font-size="9.5" font-weight="700" fill="${NV}" letter-spacing="2">NCC</text>
      <text x="200" y="424.5" font-size="7.5" fill="#fff" letter-spacing="1.6" opacity=".8">INTERIORS</text>

      <!-- 3 · camera -->
      <g class="hot" data-f="photo" tabindex="0" role="button" aria-label="Camera: photography" data-cursor="peek">
        <rect class="hit" x="150" y="330" width="130" height="86" fill="transparent"/>
        <path d="M168 360 Q160 330 186 334" fill="none" stroke="${NV}" stroke-width="3"/>
        <rect x="186" y="338" width="34" height="16" rx="3" fill="${NV}"/><rect x="232" y="342" width="16" height="10" rx="2" fill="${SL}"/>
        <rect x="160" y="352" width="110" height="62" rx="8" fill="${NV}"/><rect x="160" y="366" width="110" height="6" fill="${SL}"/>
        <g class="d-lens"><circle cx="215" cy="384" r="25" fill="#24344d" stroke="${SL}" stroke-width="4"/><circle cx="215" cy="384" r="14" fill="#0b1626"/><circle cx="209" cy="378" r="4" fill="${SK}" opacity=".8"/></g>
        <rect x="248" y="358" width="12" height="6" rx="2" fill="${MR}"/>
        <rect class="d-flash" x="150" y="330" width="130" height="86" rx="10" fill="#fff" opacity="0"/>
      </g>

      <!-- 1 · monitor -->
      <g class="hot" data-f="interior" tabindex="0" role="button" aria-label="Monitor: interior architecture" data-cursor="peek">
        <rect class="hit" x="318" y="140" width="364" height="330" fill="transparent"/>
        <rect x="488" y="378" width="24" height="70" fill="${SL}"/><rect x="426" y="448" width="148" height="12" rx="6" fill="${NV}"/>
        <rect x="320" y="150" width="360" height="228" rx="10" fill="${NV}"/>
        <image class="scr" data-set="interior" href="${ip[0]}" x="334" y="164" width="332" height="200" preserveAspectRatio="xMidYMid slice" clip-path="url(#cMon)"/>
        <rect class="scr-dim" x="334" y="164" width="332" height="200" fill="${NV}" opacity=".4" clip-path="url(#cMon)"/>
        <rect x="642" y="176" width="16" height="16" fill="${SK}" transform="rotate(8 650 184)"/>
        <rect x="636" y="196" width="16" height="16" fill="#f6e7a8" transform="rotate(-6 644 204)"/>
      </g>
      <rect x="360" y="462" width="230" height="8" rx="3" fill="${SL}"/>

      <g class="d-cap"><g transform="rotate(9 660 140)">
        <path d="M638 151 L643 134 L679 134 L684 151 Q661 156 638 151 Z" fill="#0b1626"/>
        <path d="M618 132 L661 120 L704 132 L661 144 Z" fill="${NV}"/><path d="M618 132 L661 144 L704 132 L704 134.6 L661 146.6 L618 134.6 Z" fill="#0b1626"/>
        <circle cx="661" cy="132" r="2.4" fill="#c9a24a"/>
        <path class="d-tassel" d="M661 132 Q684 131 694 136 L695 160" fill="none" stroke="#c9a24a" stroke-width="1.8" stroke-linecap="round"/><rect x="692" y="158" width="6" height="11" rx="2" fill="#c9a24a"/>
      </g></g>

      <g class="d-mug" transform="translate(-86 0)">
        <path class="steam" d="M708 404 C701 397 713 393 707 386" fill="none" stroke="#b9c6d6" stroke-width="3" stroke-linecap="round"/>
        <path class="steam s2" d="M724 404 C717 397 729 393 723 386" fill="none" stroke="#b9c6d6" stroke-width="3" stroke-linecap="round"/>
        <rect x="694" y="410" width="44" height="60" rx="6" fill="#fff" stroke="${NV}" stroke-width="3"/>
        <path d="M738 424 C756 424 756 452 738 452" fill="none" stroke="${NV}" stroke-width="5"/>
        <image href="${assetUrl('/assets/logo_k.png')}" x="702" y="424" width="28" height="28"/>
      </g>

      <g class="d-trophy" aria-hidden="true">
        <path d="M699 459 C702 442 711 433 712 420 C713 405 701 396 696 383 L750 381 C743 394 729 404 728 420 C728 434 737 443 741 459 Z" fill="url(#gTro)"/>
        <g clip-path="url(#cTro)" fill="none" stroke="#cdbfa6" stroke-width="1.1" stroke-linecap="round">${[...Array(12)]
          .map((_, i) => {
            const x = 690 + i * 5.2;
            return `<path d="M${x} 462 C${x + 9} 446 ${x + 3} 432 ${x + 8} 419 S${x + 22} 396 ${x + 18} 380"/>`;
          })
          .join('')}</g>
        <path d="M699 459 C702 442 711 433 712 420 C713 405 701 396 696 383 M750 381 C743 394 729 404 728 420 C728 434 737 443 741 459" fill="none" stroke="${NV}" stroke-width="1.3" stroke-linecap="round"/>
        <path d="${trophyPath}" fill="#f8f5ee" stroke="${NV}" stroke-width="1.1" stroke-linejoin="round"/>
        <ellipse cx="725" cy="382.6" rx="15" ry="3" fill="#ddd2bd"/>
        <text x="712" y="452" font-size="5.8" font-weight="700" fill="#c4b69c" transform="rotate(-72 712 452)">GradX</text>
        <path d="M693 470 L747 470 L745 459 Q720 453.5 695 459 Z" fill="#7a4a2a" stroke="${NV}" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M698 461 Q720 456.4 742 461" fill="none" stroke="#a8693e" stroke-width="2" stroke-linecap="round"/>
        <g class="d-tro-spark" fill="#c9a24a"><path d="M684 388l1.4 3.8 3.8 1.4-3.8 1.4-1.4 3.8-1.4-3.8-3.8-1.4 3.8-1.4z"/><path d="M756 372l1.1 3 3 1.1-3 1.1-1.1 3-1.1-3-3-1.1 3-1.1z"/></g>
      </g>

      <!-- 2 · laptop -->
      <g class="hot" data-f="graphics" tabindex="0" role="button" aria-label="Laptop: graphics and creative design" data-cursor="peek">
        <rect class="hit" x="756" y="300" width="218" height="170" fill="transparent"/>
        <rect x="772" y="308" width="186" height="146" rx="8" fill="${NV}"/>
        <image class="scr" data-set="graphics" href="${gp[0]}" x="782" y="318" width="166" height="112" preserveAspectRatio="xMidYMid slice" clip-path="url(#cLap)"/>
        <rect class="scr-dim" x="782" y="318" width="166" height="112" fill="${NV}" opacity=".4" clip-path="url(#cLap)"/>
        <path d="M756 454 H974 L966 470 H764 Z" fill="${SL}"/><rect x="842" y="454" width="46" height="5" rx="2" fill="${NV}" opacity=".5"/>
      </g>

      <!-- 4 · osmo gimbal -->
      <g class="hot" data-f="content" tabindex="0" role="button" aria-label="DJI Osmo: content creation" data-cursor="peek">
        <rect class="hit" x="986" y="336" width="56" height="134" fill="transparent"/>
        <rect x="1002" y="392" width="24" height="78" rx="10" fill="#2b2b2b"/><rect x="1007" y="402" width="14" height="20" rx="2" fill="${SK}" opacity=".7"/><circle cx="1014" cy="436" r="4" fill="${MR}"/>
        <rect x="1008" y="378" width="12" height="16" fill="#3a3a3a"/>
        <g class="d-gimbal"><rect x="996" y="352" width="36" height="28" rx="12" fill="#2b2b2b"/><circle cx="1014" cy="366" r="9" fill="#0b1626"/><circle cx="1011" cy="363" r="3" fill="${SK}"/></g>
        <circle class="d-rec" cx="1036" cy="350" r="4" fill="#e0453a" opacity="0"/>
      </g>

      <!-- 5 · phone on stand -->
      <g class="hot" data-f="contact" tabindex="0" role="button" aria-label="Phone: contact me" data-cursor="peek">
        <rect class="hit" x="1056" y="346" width="76" height="124" fill="transparent"/>
        <path d="M1066 470 L1094 440 L1124 470 Z" fill="${SL}"/>
        <g class="d-phone" transform="rotate(-8 1094 410)">
          <rect x="1070" y="352" width="50" height="96" rx="9" fill="${NV}"/>
          <rect class="d-phone-scr" x="1074" y="360" width="42" height="80" rx="5" fill="#24344d"/>
          <text class="d-hi" x="1095" y="398" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" opacity="0">say hi</text>
          <text class="d-hi" x="1095" y="414" text-anchor="middle" font-size="12" fill="#fff" opacity="0">👋</text>
        </g>
      </g>

      ${pin('interior', 356, 150)}${pin('graphics', 960, 306)}${pin('photo', 276, 334)}${pin('content', 1036, 340)}${pin('contact', 1126, 350)}
    </svg>
    <div class="d-peek" aria-hidden="true"></div>
  `;

  const svg = $('svg', deskEl);
  const peek = $('.d-peek', deskEl);
  const hots = $$('.hot', deskEl);
  let active = null;
  let cycle = null;
  let poked = false;

  // Live clock
  const hh = $('.hh', deskEl);
  const mh = $('.mh', deskEl);
  const sh = $('.sh', deskEl);
  const tt = $('.d-time', deskEl);
  const tick = () => {
    const d = new Date();
    const s = d.getSeconds();
    const m = d.getMinutes() + s / 60;
    const h = (d.getHours() % 12) + m / 60;
    hh?.setAttribute('transform', `rotate(${h * 30})`);
    mh?.setAttribute('transform', `rotate(${m * 6})`);
    sh?.setAttribute('transform', `rotate(${s * 6})`);
    if (tt) tt.textContent = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();
  };
  tick();
  setInterval(tick, 1000);

  // Screens cycle quietly
  $$('.scr', deskEl).forEach((scr) => {
    const list = cov(scr.dataset.set);
    if (!list.length) return;
    let k = 0;
    setInterval(() => {
      if (active && active.contains(scr)) return;
      k = (k + 1) % list.length;
      scr.setAttribute('href', list[k]);
    }, 3400);
  });

  function showPeek(g) {
    if (!g) return;
    const f = g.dataset.f;
    poked = true;
    deskEl.classList.add('poked');
    markFound(f);
    hots.forEach((h) => h.classList.toggle('on', h === g));
    active = g;
    peek.innerHTML = folderHTML(f, works, fine);
    const b = g.querySelector('.hit').getBBox();
    const r = svg.getBoundingClientRect();
    const dr = deskEl.getBoundingClientRect();
    const s = r.width / 1200;
    peek.style.left = `${r.left - dr.left + (b.x + b.width / 2) * s}px`;
    peek.style.top = `${r.top - dr.top + b.y * s}px`;
    peek.style.setProperty('--dx', '0px');
    peek.classList.add('show');
    const pr = peek.getBoundingClientRect();
    let dx = 0;
    if (pr.left < 8) dx = 8 - pr.left;
    else if (pr.right > window.innerWidth - 8) dx = window.innerWidth - 8 - pr.right;
    peek.style.setProperty('--dx', `${dx}px`);
    peek.classList.toggle('below', pr.top < 70);

    clearInterval(cycle);
    const scr = g.querySelector('.scr');
    if (scr && !reduce) {
      const list = cov(scr.dataset.set);
      if (list.length) {
        let k = 0;
        cycle = setInterval(() => {
          k = (k + 1) % list.length;
          scr.setAttribute('href', list[k]);
        }, 1100);
      }
    }
  }

  function hidePeek() {
    peek.classList.remove('show');
    hots.forEach((h) => h.classList.remove('on'));
    active = null;
    clearInterval(cycle);
  }

  function go(f) {
    markFound(f);
    hidePeek();
    if (f === 'contact') {
      $('#contact')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    onSelectCategory(f);
  }

  hots.forEach((g) => {
    g.addEventListener('mouseenter', () => {
      if (fine) showPeek(g);
    });
    g.addEventListener('mouseleave', () => {
      if (fine) hidePeek();
    });
    g.addEventListener('focus', () => showPeek(g));
    g.addEventListener('blur', () => {
      if (active === g) hidePeek();
    });
    g.addEventListener('click', () => {
      if (!fine && active !== g) {
        showPeek(g);
        return;
      }
      go(g.dataset.f);
    });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go(g.dataset.f);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!fine && active && !e.target.closest('#desk')) hidePeek();
  });

  $$('.desk-legend button').forEach((btn) => {
    const g = hots.find((h) => h.dataset.f === btn.dataset.f);
    btn.addEventListener('mouseenter', () => {
      if (fine) showPeek(g);
    });
    btn.addEventListener('mouseleave', () => {
      if (fine) hidePeek();
    });
    btn.addEventListener('click', () => go(btn.dataset.f));
  });

  const allBtn = $('#deskAllBtn');
  if (allBtn) {
    $('em', allBtn).textContent = String(works.length);
    allBtn.addEventListener('click', () => onSelectCategory('all'));
  }

  // Drawer Easter egg: Awards & Achievements
  initAwardsDrawer(deskEl, svg, works, resume, fine);

  if (!reduce) {
    let i = 0;
    const nudgeTimer = setInterval(() => {
      if (poked) {
        clearInterval(nudgeTimer);
        return;
      }
      const g = hots[i++ % hots.length];
      if (!g || deskEl.getBoundingClientRect().bottom < 0) return;
      g.classList.remove('nudge');
      void g.getBBox();
      g.classList.add('nudge');
    }, 1400);
  }
}

function initAwardsDrawer(deskEl, svg, works, resume, fine) {
  const drawer = $('.d-drawer', deskEl);
  const awModal = $('#aw');
  const awIn = $('#awIn');
  const awClose = $('#awClose');
  if (!drawer || !awModal || !awIn) return;

  const afold = document.createElement('button');
  afold.type = 'button';
  afold.className = 'd-peek d-afold';
  afold.setAttribute('aria-label', 'Awards and achievements folder');
  afold.innerHTML = folderHTML('awards', works, fine);
  deskEl.appendChild(afold);

  const placeFold = () => {
    const b = drawer.getBBox();
    const r = svg.getBoundingClientRect();
    const dr = deskEl.getBoundingClientRect();
    const s = r.width / 1200;
    afold.style.left = `${r.left - dr.left + (b.x + b.width / 2) * s}px`;
    afold.style.top = `${r.top - dr.top + (b.y + 18) * s}px`;
  };

  const toggleDrawer = () => {
    const on = !drawer.classList.contains('open');
    drawer.classList.toggle('open', on);
    placeFold();
    afold.classList.toggle('show', on);
    deskEl.classList.add('poked');
  };

  drawer.addEventListener('click', toggleDrawer);
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDrawer();
    }
  });

  window.addEventListener('resize', () => {
    if (drawer.classList.contains('open')) placeFold();
  });

  let activeFolder = resume.drawerFolders?.[0]?.key || 'awards';

  const renderAwards = () => {
    const folders = resume.drawerFolders || [];
    const current = folders.find((f) => f.key === activeFolder) || folders[0];
    if (!current) return;

    awIn.innerHTML = `
      <div class="aw-pill">
        <i><img src="${assetUrl('/assets/logo_k.png')}" alt="" /></i>
        <span>KENZA'S ARCHIVE DRAWER</span>
      </div>
      <div class="aw-tabs" role="tablist" aria-label="Archive folders">
        ${folders
          .map(
            (f) =>
              `<button class="aw-tab${f.key === current.key ? ' on' : ''}" type="button" data-k="${f.key}">${f.name}</button>`
          )
          .join('')}
      </div>
      <div class="aw-cards">
        ${current.items
          .map(
            (it) => `
          <div class="cert${it.image ? ' has-photo' : ''}">
            <span class="c-type">${it.type}</span>
            <b class="c-org">${it.org}</b>
            <span class="c-role">${it.title}</span>
            ${it.extra ? `<span class="c-time">${it.extra}</span>` : ''}
            <span class="c-date">${it.date}</span>
            ${it.image ? `<img class="c-photo" src="${assetUrl(it.image)}" alt="${it.title}" loading="lazy" />` : ''}
          </div>
        `
          )
          .join('')}
      </div>
    `;

    $$('.aw-tab', awIn).forEach((tab) => {
      tab.addEventListener('click', () => {
        activeFolder = tab.dataset.k;
        renderAwards();
      });
    });
  };

  afold.addEventListener('click', () => {
    renderAwards();
    awModal.classList.add('open');
    awModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });

  const closeAwards = () => {
    if (!awModal.classList.contains('open')) return;
    awModal.classList.remove('open');
    awModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (drawer.classList.contains('open')) toggleDrawer();
  };

  awClose?.addEventListener('click', closeAwards);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && awModal.classList.contains('open')) closeAwards();
  });
}
