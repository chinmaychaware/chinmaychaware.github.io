import { $, $$, assetUrl, bindImageFallback, prefersReducedMotion } from './utils.js';

export function initHaven(havenData, galleryApi) {
  const explore = $('#havenExplore');
  const axoImg = $('#havenAxoImg');
  const dotsEl = $('#havenDots');
  const roomImg = $('#havenRoomImg');
  const floorEl = $('#havenFloor');
  const roomEl = $('#havenRoom');
  const capEl = $('#havenCap');
  const openBtn = $('#havenOpenBtn');
  if (!explore || !dotsEl || !roomImg) return;

  const reduce = prefersReducedMotion();
  const rooms = havenData.rooms || [];
  let activeIdx = 0;

  if (axoImg) {
    axoImg.src = assetUrl(havenData.heroImage);
    axoImg.alt = havenData.heroAlt;
    bindImageFallback(axoImg, 'haven-axo.jpg');
  }

  dotsEl.innerHTML = rooms
    .map(
      (r, i) => `
    <button class="hs" style="left:${r.x}%;top:${r.y}%" type="button" aria-label="${r.room}, ${r.floor}" data-i="${i}" data-cursor="step in">
      <span>${r.room}</span>
    </button>
  `
    )
    .join('');

  function selectRoom(index) {
    const r = rooms[index];
    if (!r) return;
    activeIdx = index;
    $$('.hs', dotsEl).forEach((b, k) => b.classList.toggle('on', k === index));
    roomImg.classList.remove('in');
    roomImg.onload = () => roomImg.classList.add('in');
    roomImg.src = assetUrl(r.image);
    roomImg.alt = `HAVEN ${r.room}`;
    if (roomImg.complete) roomImg.classList.add('in');
    if (floorEl) floorEl.textContent = r.floor;
    if (roomEl) roomEl.textContent = r.room;
    if (capEl) capEl.textContent = r.caption || '';
  }

  bindImageFallback(roomImg, 'HAVEN room render');

  $$('.hs', dotsEl).forEach((btn) => {
    btn.addEventListener('click', () => {
      selectRoom(Number(btn.dataset.i));
      if (window.innerWidth < 800) {
        $('.ex-view', explore)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      }
    });
  });

  openBtn?.addEventListener('click', () => {
    if (!galleryApi) return;
    galleryApi.openWork('haven');
    galleryApi.showSlide(rooms[activeIdx]?.galleryIndex ?? 0);
  });

  if (rooms.length) selectRoom(0);
}
