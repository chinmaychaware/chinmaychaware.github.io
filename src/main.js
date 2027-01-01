import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/desk-content.css';
import './styles/overlays.css';

import { $$, loadPortfolioData, spacedLetters } from './modules/utils.js';
import { initHero } from './modules/hero.js';
import { initAbout } from './modules/lanyard.js';
import { initDesk } from './modules/desk.js';
import { initGallery } from './modules/gallery.js';
import { initContentPanel } from './modules/contentPanel.js';
import { initHaven } from './modules/haven.js';
import { initContactAndChrome } from './modules/contact.js';

async function bootstrap() {
  $$('[data-letters]').forEach(spacedLetters);
  initHero();

  try {
    const { profile, resume, works, videos, stats, haven } = await loadPortfolioData();

    initAbout(profile, resume);
    initContentPanel(stats, videos);
    const galleryApi = initGallery(works);
    initDesk({
      works,
      resume,
      onSelectCategory: (cat) => galleryApi?.setFilter(cat, true, true)
    });
    initHaven(haven, galleryApi);
    initContactAndChrome(profile, works, galleryApi);

    // Hero block category links (#g-interior, #g-graphics, #g-photo, #g-content)
    const G2F = {
      '#g-interior': 'interior',
      '#g-graphics': 'graphics',
      '#g-photo': 'photo',
      '#g-content': 'content'
    };
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#g-"]');
      if (!link) return;
      const cat = G2F[link.getAttribute('href')];
      if (!cat) return;
      e.preventDefault();
      galleryApi?.setFilter(cat, true, true);
    });
  } catch (err) {
    console.error('Portfolio initialization failed:', err);
  }
}

bootstrap();
