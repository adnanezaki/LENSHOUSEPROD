/* ==========================================================================
   LENS HOUSE PROD — JavaScript principal
   --------------------------------------------------------------------------
   CONFIGURATION FACILE :
   Modifiez simplement l'objet SITE_CONFIG et le tableau PROJECTS ci-dessous
   pour mettre à jour votre numéro WhatsApp, Instagram et vos réalisations.
   ========================================================================== */

const SITE_CONFIG = {
  // Numéro WhatsApp au format international SANS "+" ni espaces (Maroc : 212...)
  whatsappNumber: '212600000000',
  whatsappDisplay: '+212 6 00 00 00 00',

  // Compte Instagram
  instagramUrl: 'https://instagram.com/lenshouseprod',
  instagramHandle: '@lenshouseprod',

  // Message WhatsApp par défaut
  defaultWhatsappMessage:
    'Bonjour Lens House Prod, je souhaite avoir plus d’informations sur vos services.',
};

/* --------------------------------------------------------------------------
   PORTFOLIO / RÉALISATIONS
   Pour intégrer une vraie vidéo dans la modale :
   - Vidéo MP4 locale : mediaType: 'video', mediaSrc: 'assets/ma-video.mp4'
   - Vidéo YouTube    : mediaType: 'iframe', mediaSrc: 'https://www.youtube.com/embed/VOTRE_ID?rel=0'
   - Image seule      : mediaType: 'image', mediaSrc: 'assets/mon-image.png'
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: 'podcast-business-1',
    title: 'Podcast Visionnaires — Épisode #12',
    category: 'podcasts',
    categoryLabel: 'Podcasts',
    client: 'Studio Lens House · Mohammedia',
    year: '2026',
    thumbnail: 'assets/portfolio-podcast-1.jpg',
    mediaType: 'image',
    mediaSrc: 'assets/portfolio-podcast-1.jpg',
    description:
      'Captation multi-caméras 4K d’une interview fondateur dans notre studio acoustique à Mohammedia, avec étalonnage cinéma, mixage vocal broadcast et déclinaison en 6 Reels.',
    tags: ['3 Caméras 4K', 'Audio Broadcast', '6 Reels'],
    serviceMatch: 'Pack Podcast Clé en Main',
  },
  {
    id: 'film-parfum-1',
    title: 'Campagne Fragrance Nocturne',
    category: 'filmmaking',
    categoryLabel: 'Filmmaking & Pub',
    client: 'Maison Privée · Casablanca',
    year: '2026',
    thumbnail: 'assets/portfolio-film-1.jpg',
    mediaType: 'image',
    mediaSrc: 'assets/portfolio-film-1.jpg',
    description:
      'Film publicitaire de 30 secondes tourné sur slider motorisé avec éclairage ambre haute précision, fumée légère et sound design immersif pour lancement social media.',
    tags: ['Direction Artistique', 'Film Pub 30s', 'Étalonnage'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
  {
    id: 'reels-fashion-1',
    title: 'Série Reels & Growth — Lifestyle',
    category: 'reels',
    categoryLabel: 'Reels & SMMA',
    client: 'Marque Prêt-à-Porter · Rabat',
    year: '2026',
    thumbnail: 'assets/portfolio-reels-1.jpg',
    mediaType: 'image',
    mediaSrc: 'assets/portfolio-reels-1.jpg',
    description:
      'Production mensuelle de 12 Reels rythmés sur gimbal vertical, direction éditoriale et gestion de campagnes Meta Ads pour booster la notoriété et les ventes.',
    tags: ['12 Reels / Mois', 'Meta Ads', 'Stratégie SMMA'],
    serviceMatch: 'SMMA & Publicité',
  },
  {
    id: 'podcast-regie-2',
    title: 'Talk-Show Entrepreneurs — Régie Live',
    category: 'podcasts',
    categoryLabel: 'Podcasts',
    client: 'Collectif Digital · Casablanca',
    year: '2026',
    thumbnail: 'assets/portfolio-podcast-2.jpg',
    mediaType: 'image',
    mediaSrc: 'assets/portfolio-podcast-2.jpg',
    description:
      'Dispositif de captation en direct avec monitoring 4 écrans, commutation live multi-angles et sauvegarde audio multipiste pour une saison complète de 10 épisodes.',
    tags: ['Régie Live', 'Multipiste Audio', 'Saison 10 Ép.'],
    serviceMatch: 'Studio Podcast (Location)',
  },
  /* EDIT: Dupliquez un bloc ci-dessus pour ajouter de nouvelles réalisations
     (la grille s'adapte automatiquement à 3 colonnes à partir de 5 ou 6 projets). */
];

/* ==========================================================================
   INITIALISATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initSiteConfig();
  initHeaderAndActiveNav();
  initMobileMenu();
  initScrollReveal();
  initPortfolio();
  initServicePrefill();
  initContactForm();
  initFooterYear();
});

/* --------------------------------------------------------------------------
   1. Application centralisée de la configuration (WhatsApp / Instagram)
   -------------------------------------------------------------------------- */
function buildWhatsappUrl(message) {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(message || SITE_CONFIG.defaultWhatsappMessage);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

function initSiteConfig() {
  document.querySelectorAll('[data-whatsapp-link]').forEach((el) => {
    const customMsg = el.getAttribute('data-whatsapp-message');
    el.setAttribute('href', buildWhatsappUrl(customMsg));
  });

  document.querySelectorAll('[data-whatsapp-display]').forEach((el) => {
    el.textContent = SITE_CONFIG.whatsappDisplay;
  });

  document.querySelectorAll('[data-instagram-link]').forEach((el) => {
    el.setAttribute('href', SITE_CONFIG.instagramUrl);
  });

  document.querySelectorAll('[data-instagram-handle]').forEach((el) => {
    el.textContent = SITE_CONFIG.instagramHandle;
  });
}

/* --------------------------------------------------------------------------
   2. Header translucide au scroll + lien actif selon la section visible
   -------------------------------------------------------------------------- */
function initHeaderAndActiveNav() {
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }
}

/* --------------------------------------------------------------------------
   3. Menu mobile (burger)
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const burger = document.getElementById('burger-btn');
  const menu = document.getElementById('mobile-menu');
  if (!burger || !menu) return;

  const setOpen = (open) => {
    burger.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute(
      'aria-label',
      open ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'
    );
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
  };

  burger.addEventListener('click', () => {
    const isOpen = burger.classList.contains('is-open');
    setOpen(!isOpen);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      burger.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 960 && menu.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   4. Animations d'apparition au scroll (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. Portfolio : Grille, Filtres & Modale Lightbox
   -------------------------------------------------------------------------- */
function initPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const modal = document.getElementById('portfolio-modal');
  const modalMedia = document.getElementById('modal-media');
  const modalCategory = document.getElementById('modal-category');
  const modalYear = document.getElementById('modal-year');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTags = document.getElementById('modal-tags');
  const modalClose = document.getElementById('modal-close');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');
  const modalCta = document.getElementById('modal-cta');

  if (!grid || !modal) return;

  let activeFilter = 'all';
  let visibleProjects = [...PROJECTS];
  let currentIndex = 0;
  let lastFocusedTrigger = null;

  const renderGrid = (filter) => {
    activeFilter = filter;
    visibleProjects =
      filter === 'all'
        ? [...PROJECTS]
        : PROJECTS.filter((project) => project.category === filter);

    grid.innerHTML = '';
    grid.setAttribute('data-count', String(visibleProjects.length));

    visibleProjects.forEach((project, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'portfolio-card';
      card.style.animationDelay = `${index * 0.06}s`;
      card.setAttribute('aria-label', `Voir le projet ${project.title} (${project.categoryLabel})`);

      card.innerHTML = `
        <div class="portfolio-thumb">
          <img src="${project.thumbnail}" alt="${escapeHtml(project.title)}" loading="lazy" decoding="async">
          <span class="portfolio-category-badge">${escapeHtml(project.categoryLabel)}</span>
          <span class="portfolio-play" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="7 5 19 12 7 19 7 5"></polygon>
            </svg>
          </span>
        </div>
        <div class="portfolio-info">
          <h3 class="portfolio-title">${escapeHtml(project.title)}</h3>
          <p class="portfolio-client">${escapeHtml(project.client)}</p>
        </div>
      `;

      card.addEventListener('click', () => {
        lastFocusedTrigger = card;
        openModal(index);
      });

      grid.appendChild(card);
    });
  };

  const renderModalContent = (project) => {
    modalMedia.innerHTML = '';

    if (project.mediaType === 'video') {
      const video = document.createElement('video');
      video.src = project.mediaSrc;
      video.poster = project.thumbnail;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      modalMedia.appendChild(video);
    } else if (project.mediaType === 'iframe') {
      const iframe = document.createElement('iframe');
      iframe.src = project.mediaSrc;
      iframe.title = project.title;
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      modalMedia.appendChild(iframe);
    } else {
      const img = document.createElement('img');
      img.src = project.mediaSrc;
      img.alt = project.title;
      modalMedia.appendChild(img);

      const note = document.createElement('div');
      note.className = 'modal-media-placeholder';
      note.textContent = 'Aperçu photo — remplaçable par votre vidéo MP4 / YouTube';
      modalMedia.appendChild(note);
    }

    modalCategory.textContent = project.categoryLabel;
    modalYear.textContent = `${project.client} · ${project.year}`;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;

    modalTags.innerHTML = project.tags
      .map((tag) => `<span>${escapeHtml(tag)}</span>`)
      .join('');

    modalCta.setAttribute('data-service-select', project.serviceMatch);
  };

  const openModal = (index) => {
    currentIndex = index;
    renderModalContent(visibleProjects[currentIndex]);
    modal.hidden = false;
    document.body.classList.add('no-scroll');

    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      modalClose.focus();
    });
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');

    // Stoppe immédiatement toute vidéo ou iframe en cours
    modalMedia.innerHTML = '';

    setTimeout(() => {
      if (!modal.classList.contains('is-open')) {
        modal.hidden = true;
      }
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
        lastFocusedTrigger = null;
      }
    }, 260);
  };

  const navigateModal = (step) => {
    if (!visibleProjects.length) return;
    currentIndex = (currentIndex + step + visibleProjects.length) % visibleProjects.length;
    renderModalContent(visibleProjects[currentIndex]);
  };

  // Boutons de filtre
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      if (filter === activeFilter) return;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderGrid(filter);
    });
  });

  // Fermeture & navigation modale
  modalClose.addEventListener('click', closeModal);
  modal.querySelectorAll('[data-modal-close]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });
  modalPrev.addEventListener('click', () => navigateModal(-1));
  modalNext.addEventListener('click', () => navigateModal(1));

  modalCta.addEventListener('click', () => {
    const serviceValue = modalCta.getAttribute('data-service-select');
    preselectService(serviceValue);
    closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') navigateModal(-1);
    if (event.key === 'ArrowRight') navigateModal(1);
  });

  // Rendu initial
  renderGrid('all');
}

/* --------------------------------------------------------------------------
   6. Pré-sélection automatique du service depuis les cartes & packs
   -------------------------------------------------------------------------- */
function preselectService(value) {
  if (!value) return;
  const select = document.getElementById('service');
  if (!select) return;
  const optionExists = Array.from(select.options).some((opt) => opt.value === value);
  if (optionExists) {
    select.value = value;
  }
}

function initServicePrefill() {
  document.querySelectorAll('[data-service-select]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const value = trigger.getAttribute('data-service-select');
      preselectService(value);
    });
  });
}

/* --------------------------------------------------------------------------
   7. Validation & soumission du formulaire de contact
      (avec option de redirection directe sur WhatsApp pré-rempli)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusBox = document.getElementById('form-status');
  if (!form || !statusBox) return;

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('error-name'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Veuillez indiquer votre nom.'),
    },
    contact: {
      input: document.getElementById('contact-field'),
      error: document.getElementById('error-contact'),
      validate: (v) =>
        v.trim().length >= 6
          ? ''
          : 'Veuillez saisir un numéro de téléphone ou un email valide.',
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('error-message'),
      validate: (v) =>
        v.trim().length >= 10
          ? ''
          : 'Merci de préciser votre besoin en quelques mots (10 caractères min.).',
    },
  };

  Object.values(fields).forEach(({ input, error }) => {
    input.addEventListener('input', () => {
      input.classList.remove('is-invalid');
      error.textContent = '';
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    statusBox.hidden = true;

    let isValid = true;
    Object.values(fields).forEach(({ input, error, validate }) => {
      const message = validate(input.value);
      error.textContent = message;
      input.classList.toggle('is-invalid', Boolean(message));
      if (message) isValid = false;
    });

    if (!isValid) {
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const nameVal = fields.name.input.value.trim();
    const contactVal = fields.contact.input.value.trim();
    const serviceVal = document.getElementById('service').value;
    const messageVal = fields.message.input.value.trim();

    const waText = [
      `Bonjour Lens House Prod,`,
      `Nom : ${nameVal}`,
      `Contact : ${contactVal}`,
      `Service : ${serviceVal}`,
      `Message : ${messageVal}`,
    ].join('\n');

    const waUrl = buildWhatsappUrl(waText);

    statusBox.innerHTML = `
      <p><strong>Merci ${escapeHtml(nameVal)} !</strong> Votre demande pour <strong>${escapeHtml(serviceVal)}</strong> est prête.</p>
      <p>Pour une réponse immédiate, envoyez-la directement sur notre WhatsApp :</p>
      <a class="form-status-wa" href="${waUrl}" target="_blank" rel="noopener noreferrer">
        Envoyer sur WhatsApp ↗
      </a>
    `;
    statusBox.hidden = false;
    form.reset();
    statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

/* --------------------------------------------------------------------------
   8. Année dynamique du footer & utilitaire anti-XSS
   -------------------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
