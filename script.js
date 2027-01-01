/* ==========================================================================
   LENS HOUSE PROD — JavaScript principal
   --------------------------------------------------------------------------
   CONFIGURATION FACILE :
   Modifiez simplement l'objet SITE_CONFIG et le tableau PROJECTS ci-dessous
   pour mettre à jour votre numéro WhatsApp, Instagram et vos réalisations.
   ========================================================================== */

const SITE_CONFIG = {
  // Numéro de téléphone & WhatsApp officiel
  phoneNumber: '+212663311208',
  phoneDisplay: '+212663311208',
  whatsappNumber: '212663311208',
  whatsappDisplay: '+212663311208',

  // Email officiel
  email: 'lenshouseprod@gmail.com',

  // Compte Instagram
  instagramUrl: 'https://instagram.com/lenshouseprod',
  instagramHandle: '@lenshouseprod',

  // Message WhatsApp par défaut
  defaultWhatsappMessage:
    'Bonjour Lens House Prod, je souhaite avoir plus d’informations sur vos services.',
};

/* --------------------------------------------------------------------------
   UTILITAIRE : Normalisation & encodage sûr des chemins médias
   Gère les espaces, accents, caractères spéciaux et séparateurs Windows (\)
   afin que les fichiers fonctionnent en local ET en production (Vercel/Linux).
   -------------------------------------------------------------------------- */
function encodeMediaPath(rawPath) {
  if (!rawPath) return '';
  if (/^(https?:|data:|blob:)/i.test(rawPath)) return rawPath;
  const normalized = String(rawPath).replace(/\\/g, '/').replace(/^\/+/, '');
  return normalized
    .split('/')
    .map((segment) => {
      try {
        return encodeURIComponent(decodeURIComponent(segment));
      } catch {
        return encodeURIComponent(segment);
      }
    })
    .join('/');
}

/* --------------------------------------------------------------------------
   PORTFOLIO / RÉALISATIONS
   Fusion des 4 créations studio locales + tous les médias liés depuis
   Google Drive (via assets/portfolio-manifest.js).
   Les titres, catégories et accroches sont éditorialisés — aucun nom de
   dossier technique brut n'est affiché côté visiteur.
   -------------------------------------------------------------------------- */
const PORTFOLIO_MANIFEST = window.PORTFOLIO_MEDIA_MANIFEST || {};

function getFolderImages(folderKey) {
  return PORTFOLIO_MANIFEST[folderKey]?.images || [];
}

function getFolderVideo(folderKey, index = 0) {
  return PORTFOLIO_MANIFEST[folderKey]?.videos?.[index]?.src || '';
}

function getFolderVideoThumbnail(folderKey, index = 0) {
  return PORTFOLIO_MANIFEST[folderKey]?.videos?.[index]?.thumbnail || '';
}

const PROJECTS = [
  /* --- 1. Réalisations Studio existantes (100 % préservées) --- */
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
    alt: 'Invité en train d’enregistrer un épisode de podcast au micro studio dans l’éclairage ambre de Lens House Prod à Mohammedia',
    description:
      'Captation multi-caméras 4K d’une interview fondateur dans notre studio acoustique à Mohammedia, avec étalonnage cinéma, mixage vocal broadcast et déclinaison en 6 Reels.',
    tags: ['3 Caméras 4K', 'Audio Broadcast', '6 Reels'],
    serviceMatch: 'Production Podcast Clé en Main',
  },
  {
    id: 'film-parfum-1',
    title: 'Campagne Fragrance Nocturne',
    category: 'film',
    categoryLabel: 'Film & Pub',
    client: 'Maison Privée · Casablanca',
    year: '2026',
    thumbnail: 'assets/portfolio-film-1.jpg',
    mediaType: 'image',
    mediaSrc: 'assets/portfolio-film-1.jpg',
    alt: 'Caméra cinéma sur slider motorisé filmant un flacon de parfum sombre sur pierre volcanique avec fumée et rétroéclairage doré',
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
    alt: 'Cadreur utilisant une caméra verticale sur gimbal motorisé pour un tournage Reels lifestyle en lumière dorée',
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
    alt: 'Régie de monitoring multi-caméras affichant quatre angles de podcast et formes d’ondes audio sur console de mixage',
    description:
      'Dispositif de captation en direct avec monitoring 4 écrans, commutation live multi-angles et sauvegarde audio multipiste pour une saison complète de 10 épisodes.',
    tags: ['Régie Live', 'Multipiste Audio', 'Saison 10 Ép.'],
    serviceMatch: 'Studio Podcast (Location)',
  },

  /* --- 2. Projets éditorialisés (hébergés sur Google Drive) --- */
  {
    id: 'chaba-marya-live-video',
    title: 'Festival des Plages — Aftermovie Live',
    category: 'evenementiel',
    categoryLabel: 'Événementiel',
    client: 'Scène Maroc Telecom · 2025',
    year: '2025',
    mediaType: 'iframe',
    mediaSrc: getFolderVideo('chaba marya festival maroc telecom', 0),
    poster: 'https://drive.google.com/thumbnail?id=1VDV46xlnCP38bbdzw40WOk9evsit-Fle&sz=w1600',
    thumbnail: 'https://drive.google.com/thumbnail?id=1VDV46xlnCP38bbdzw40WOk9evsit-Fle&sz=w1200',
    alt: 'Chanteuse sur scène sous les projecteurs lors du Festival des Plages Maroc Telecom',
    description:
      'Aftermovie nerveux captant l’énergie de la scène principale, l’ambiance du public et les temps forts du concert live au Festival des Plages 2025.',
    tags: ['Aftermovie', 'Concert Live', 'Montage Rythmé'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
  {
    id: 'ain-atlas-surf-gallery',
    title: 'Aïn Atlas — Surf & Esprit Côtier',
    category: 'editorial',
    categoryLabel: 'Éditorial Photo',
    client: 'Série Sport & Océan · Maroc',
    year: '2025',
    mediaType: 'image',
    thumbnail: 'https://drive.google.com/thumbnail?id=1NJSMHVU_7M85-gl5QVIaySepw4mPGyA5&sz=w1200',
    mediaSrc: 'https://drive.google.com/thumbnail?id=1NJSMHVU_7M85-gl5QVIaySepw4mPGyA5&sz=w1600',
    gallery: getFolderImages('ain atlas'),
    alt: 'Surfeur glissant sur une vague lumineuse de l’Atlantique lors du reportage photo Aïn Atlas',
    description:
      'Reportage photographique immersif de 93 clichés uniques mêlant action surf en mer, préparation côtière et instants lifestyle baignés de lumière atlantique.',
    tags: ['93 Photos', 'Sport & Surf', 'Reportage'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
  {
    id: 'ain-atlas-ocean-film',
    title: 'Aïn Atlas — Capsule Océan & Mouvement',
    category: 'film',
    categoryLabel: 'Film & Pub',
    client: 'Série Sport & Lifestyle · Maroc',
    year: '2025',
    mediaType: 'iframe',
    mediaSrc: getFolderVideo('ain atlas', 0),
    poster: 'https://drive.google.com/thumbnail?id=1RqvCS8d6HcYqvPdozb9eArJUaLOPs45j&sz=w1600',
    thumbnail: 'https://drive.google.com/thumbnail?id=1RqvCS8d6HcYqvPdozb9eArJUaLOPs45j&sz=w1200',
    alt: 'Surfeur sur une vague turquoise capturé pour la capsule vidéo Aïn Atlas',
    description:
      'Capsule vidéo dynamique dédiée à l’univers du surf et de la glisse sur la côte atlantique : cadence fluide, plans d’action serrés et étalonnage lumineux.',
    tags: ['Film Court', 'Sport Outdoor', 'Color Grading'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
  {
    id: 'hotel-ibis-architecture',
    title: 'Hôtel Ibis — Architecture & Art de Recevoir',
    category: 'editorial',
    categoryLabel: 'Éditorial Photo',
    client: 'Hôtellerie · France',
    year: '2025',
    mediaType: 'image',
    thumbnail: 'https://drive.google.com/thumbnail?id=1IANPI-y2lwVFb_n6eDbOwod2sXZKOWzF&sz=w1200',
    mediaSrc: 'https://drive.google.com/thumbnail?id=1IANPI-y2lwVFb_n6eDbOwod2sXZKOWzF&sz=w1600',
    gallery: getFolderImages('Hotel ibis france'),
    alt: 'Véranda lumineuse et espace restauration végétalisé de l’Hôtel Ibis capturés en lumière naturelle',
    description:
      'Série complète de 63 photographies d’intérieur mettant en valeur la véranda végétalisée, le mobilier chaleureux et l’identité conviviale de l’établissement.',
    tags: ['63 Photos', 'Architecture', 'Hôtellerie'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
  {
    id: 'gastronomie-culinaire-gallery',
    title: 'Table d’Exception — Savoir-Faire Culinaire',
    category: 'editorial',
    categoryLabel: 'Éditorial Photo',
    client: 'Traiteur & Gastronomie · Maroc',
    year: '2025',
    mediaType: 'image',
    thumbnail: 'https://drive.google.com/thumbnail?id=1iR9ShnGG0wSHuIcqu-U0JIEmgS1de1KG&sz=w1200',
    mediaSrc: 'https://drive.google.com/thumbnail?id=1iR9ShnGG0wSHuIcqu-U0JIEmgS1de1KG&sz=w1600',
    gallery: getFolderImages('payla'),
    alt: 'Dégustation d’huîtres fraîches et service traiteur soigné lors d’une réception gastronomique',
    description:
      'Reportage culinaire de 75 photos capturant les gestes des chefs, les textures d’ingrédients et l’art du service en événement privé.',
    tags: ['75 Photos', 'Gastronomie', 'Événement Privé'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
  {
    id: 'chaba-marya-stage-gallery',
    title: 'Festival des Plages — Scène & Public Live',
    category: 'evenementiel',
    categoryLabel: 'Événementiel',
    client: 'Scène Maroc Telecom · 2025',
    year: '2025',
    mediaType: 'image',
    thumbnail: 'https://drive.google.com/thumbnail?id=13BlXZM-So3mHMN50OQM-2z_T5cuOW59K&sz=w1200',
    mediaSrc: 'https://drive.google.com/thumbnail?id=13BlXZM-So3mHMN50OQM-2z_T5cuOW59K&sz=w1600',
    gallery: getFolderImages('chaba marya festival maroc telecom'),
    alt: 'Artiste au micro souriant sur la scène du Festival des Plages Maroc Telecom devant le batteur',
    description:
      'Série concert de 4 portraits scéniques saisis sous les projecteurs : émotion live, présence artistique et complicité avec le public.',
    tags: ['4 Photos', 'Concert', 'Couverture Scène'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
  {
    id: 'zenata-open-air-gallery',
    title: 'Zenata Open Air — Marché & Rencontres',
    category: 'evenementiel',
    categoryLabel: 'Événementiel',
    client: 'Événement Communautaire · Zenata',
    year: '2025',
    mediaType: 'image',
    thumbnail: 'https://drive.google.com/thumbnail?id=1Bi2qXejFW9W4_BSkHioSIRcwIRVWAeBW&sz=w1200',
    mediaSrc: 'https://drive.google.com/thumbnail?id=1Bi2qXejFW9W4_BSkHioSIRcwIRVWAeBW&sz=w1600',
    gallery: getFolderImages('znata_'),
    alt: 'Visiteurs et créatrices échangeant autour de stands artisanaux lors d’un événement en plein air à Zenata',
    description:
      'Couverture de 37 clichés lumineux dédiés aux artisans locaux, aux échanges conviviaux et aux temps forts familiaux en plein air.',
    tags: ['37 Photos', 'Lifestyle', 'Événementiel'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
  {
    id: 'umbra-fest-aftermovie',
    title: 'Umbra Fest — Aftermovie Officiel',
    category: 'evenementiel',
    categoryLabel: 'Événementiel',
    client: 'Umbra Fest · Édition Spéciale',
    year: '2025',
    mediaType: 'iframe',
    mediaSrc: getFolderVideo('UMBRA FEST', 0),
    poster: getFolderVideoThumbnail('UMBRA FEST', 0),
    thumbnail: getFolderVideoThumbnail('UMBRA FEST', 0),
    alt: 'Aftermovie officiel du festival Umbra Fest monté au format social media',
    description:
      'Récapitulatif vidéo officiel du festival : transitions rythmées, sound design percutant et format pensé pour maximiser l’engagement Instagram.',
    tags: ['Aftermovie', 'Format Social', 'Sound Design'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
  {
    id: 'kbs-brand-reel',
    title: 'KBS — Capsule Brandée & Impact Social',
    category: 'reels',
    categoryLabel: 'Reels & SMMA',
    client: 'KBS · Branded Content',
    year: '2025',
    mediaType: 'iframe',
    mediaSrc: getFolderVideo('KBS', 0),
    poster: getFolderVideoThumbnail('KBS', 0),
    thumbnail: getFolderVideoThumbnail('KBS', 0),
    alt: 'Capsule vidéo verticale brandée produite pour KBS par Lens House Prod',
    description:
      'Montage vertical rythmé conçu pour les réseaux sociaux : accroche immédiate, coupe dynamique et finition contrastée adaptée aux campagnes Ads.',
    tags: ['Branded Reel', 'Social Media', 'Vertical'],
    serviceMatch: 'SMMA & Publicité',
  },
  {
    id: 'trio-sequence-01',
    title: 'Trio — Séquence Live 01',
    category: 'film',
    categoryLabel: 'Film & Pub',
    client: 'Production Collective · Maroc',
    year: '2025',
    mediaType: 'iframe',
    mediaSrc: getFolderVideo('trio_', 0),
    poster: getFolderVideoThumbnail('trio_', 0),
    thumbnail: getFolderVideoThumbnail('trio_', 0),
    alt: 'Séquence filmée Trio 01 — capture dynamique et montage rythmé',
    description:
      'Première déclinaison visuelle du projet Trio : montage dynamique, rythme maîtrisé et mise en valeur fluide de la performance filmée.',
    tags: ['Film Court', 'Montage', '4K / HD'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
  {
    id: 'trio-sequence-02',
    title: 'Trio — Cut Étendu 02',
    category: 'film',
    categoryLabel: 'Film & Pub',
    client: 'Production Collective · Maroc',
    year: '2025',
    mediaType: 'iframe',
    mediaSrc: getFolderVideo('trio_', 1),
    poster: getFolderVideoThumbnail('trio_', 1),
    thumbnail: getFolderVideoThumbnail('trio_', 1),
    alt: 'Version longue Trio 02 — cut étendu réalisé par Lens House Prod',
    description:
      'Seconde version longue offrant une immersion prolongée dans l’univers visuel du projet Trio, pensée pour la diffusion YouTube et grand écran.',
    tags: ['Version Longue', 'Post-Production', 'Son Mixé'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
  {
    id: 'moro-clip-teaser',
    title: 'Moro — Teaser Clip Officiel',
    category: 'film',
    categoryLabel: 'Film & Pub',
    client: 'Production Musicale · Maroc',
    year: '2025',
    mediaType: 'image',
    thumbnail: 'https://drive.google.com/thumbnail?id=1NynjNQk2PxUvLSwA4Cx-d9k7OoQAZah0&sz=w1200',
    mediaSrc: 'https://drive.google.com/thumbnail?id=1NynjNQk2PxUvLSwA4Cx-d9k7OoQAZah0&sz=w1600',
    alt: 'Visuel teaser en quatre plans du clip musical Moro avec flammes, silhouettes urbaines et éclairage néon',
    description:
      'Planche teaser cinématographique annonçant la sortie du clip musical Moro : contraste intense, lueur ambre et direction artistique urbaine.',
    tags: ['Teaser Clip', 'Musique', 'Direction Artistique'],
    serviceMatch: 'Filmmaking & Video Editing',
  },
];

/* ==========================================================================
   INITIALISATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initLegacyRedirects();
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
   0. Redirection propre des anciennes ancres Packs / Tarifs / Pricing
   -------------------------------------------------------------------------- */
function initLegacyRedirects() {
  const handleHash = () => {
    const legacyHashes = new Set(['#packs', '#tarifs', '#pricing', '#offres', '#rates']);
    if (legacyHashes.has(window.location.hash.toLowerCase())) {
      window.history.replaceState(null, '', '#contact');
      const contact = document.getElementById('contact');
      if (contact) {
        contact.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
  handleHash();
  window.addEventListener('hashchange', handleHash);
}

/* --------------------------------------------------------------------------
   1. Application centralisée de la configuration (WhatsApp / Instagram)
   -------------------------------------------------------------------------- */
function buildWhatsappUrl(message) {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(message || SITE_CONFIG.defaultWhatsappMessage);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

function initSiteConfig() {
  const cleanPhone = SITE_CONFIG.phoneNumber.replace(/[^\d+]/g, '');

  document.querySelectorAll('[data-phone-link]').forEach((el) => {
    el.setAttribute('href', `tel:${cleanPhone}`);
  });

  document.querySelectorAll('[data-phone-display]').forEach((el) => {
    el.textContent = SITE_CONFIG.phoneDisplay;
  });

  document.querySelectorAll('[data-email-link]').forEach((el) => {
    el.setAttribute('href', `mailto:${SITE_CONFIG.email}`);
  });

  document.querySelectorAll('[data-email-display]').forEach((el) => {
    el.textContent = SITE_CONFIG.email;
  });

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
  const galleryPrev = document.getElementById('modal-gallery-prev');
  const galleryNext = document.getElementById('modal-gallery-next');
  const galleryCounter = document.getElementById('modal-gallery-counter');

  if (!grid || !modal) return;

  let activeFilter = 'all';
  let visibleProjects = [...PROJECTS];
  let currentIndex = 0;
  let currentGalleryIndex = 0;
  let currentGallery = [];
  let lastFocusedTrigger = null;

  const getFilteredProjects = (filter) => {
    if (filter === 'all') return [...PROJECTS];
    if (filter === 'media:image') {
      return PROJECTS.filter((project) => project.mediaType === 'image');
    }
    if (filter === 'media:video') {
      return PROJECTS.filter(
        (project) => project.mediaType === 'video' || project.mediaType === 'iframe'
      );
    }
    return PROJECTS.filter((project) => project.category === filter);
  };

  // Masque automatiquement le bouton "Vidéos" uniquement si aucun projet vidéo n'est présent ?
  // On le garde visible mais informatif (affiche un état vide élégant si 0 vidéo pour l'instant).
  const deriveAlt = (project) => {
    if (project.alt) return project.alt;
    const rawName = (project.mediaSrc || project.thumbnail || '').split('/').pop() || '';
    const cleanName = rawName.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim();
    return `${project.title} — ${project.categoryLabel}${cleanName ? ` (${cleanName})` : ''}`;
  };

  const renderGrid = (filter) => {
    activeFilter = filter;
    visibleProjects = getFilteredProjects(filter);

    grid.innerHTML = '';
    grid.setAttribute('data-count', String(visibleProjects.length));

    if (!visibleProjects.length) {
      const empty = document.createElement('div');
      empty.className = 'portfolio-empty';
      empty.innerHTML = `
        <p class="portfolio-empty-title">Aucune réalisation dans ce filtre pour le moment</p>
        <p class="portfolio-empty-text">
          Déposez vos vidéos dans <code>assets/Portfolio/</code> et ajoutez-les au tableau <code>PROJECTS</code> dans <code>script.js</code>.
        </p>
      `;
      grid.appendChild(empty);
      return;
    }

    visibleProjects.forEach((project, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'portfolio-card';
      card.style.animationDelay = `${index * 0.06}s`;
      card.setAttribute('aria-label', `Voir le projet ${project.title} (${project.categoryLabel})`);

      const isVideoFile = project.mediaType === 'video';
      const isVideoAny = isVideoFile || project.mediaType === 'iframe';
      const thumbSrc = encodeMediaPath(project.poster || project.thumbnail || '');
      const mediaSrc = encodeMediaPath(project.mediaSrc || '');
      const altText = deriveAlt(project);

      const previewMarkup = isVideoFile
        ? `<video
             src="${mediaSrc}#t=0.5"
             ${thumbSrc ? `poster="${thumbSrc}"` : ''}
             preload="metadata"
             muted
             playsinline
             loop
             aria-label="${escapeHtml(altText)}"
           ></video>`
        : `<img
             src="${thumbSrc}"
             alt="${escapeHtml(altText)}"
             loading="lazy"
             decoding="async"
             referrerpolicy="no-referrer"
           >`;

      const galleryCount = Array.isArray(project.gallery) ? project.gallery.length : 0;
      const mediaTypeBadge = isVideoAny
        ? `<span class="portfolio-type-badge">Vidéo</span>`
        : galleryCount > 1
        ? `<span class="portfolio-type-badge portfolio-count-badge">${galleryCount} photos</span>`
        : '';

      card.innerHTML = `
        <div class="portfolio-thumb">
          ${previewMarkup}
          <span class="portfolio-category-badge">${escapeHtml(project.categoryLabel)}</span>
          ${mediaTypeBadge}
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

      // Aperçu vidéo fluide au survol (desktop) sans lecture automatique sonore
      if (isVideoFile) {
        const videoEl = card.querySelector('video');
        if (videoEl) {
          card.addEventListener('mouseenter', () => {
            videoEl.play().catch(() => {});
          });
          card.addEventListener('mouseleave', () => {
            videoEl.pause();
            videoEl.currentTime = 0;
          });
        }
      }

      card.addEventListener('click', () => {
        lastFocusedTrigger = card;
        openModal(index);
      });

      grid.appendChild(card);
    });
  };

  const updateGalleryUI = () => {
    const hasGallery = currentGallery.length > 1;
    if (galleryPrev) galleryPrev.hidden = !hasGallery;
    if (galleryNext) galleryNext.hidden = !hasGallery;
    if (galleryCounter) {
      galleryCounter.hidden = !hasGallery;
      if (hasGallery) {
        galleryCounter.textContent = `${currentGalleryIndex + 1} / ${currentGallery.length}`;
      }
    }
  };

  const renderGallerySlide = (project) => {
    const slidePath = currentGallery[currentGalleryIndex];
    const encoded = encodeMediaPath(slidePath);
    modalMedia.innerHTML = '';

    const img = document.createElement('img');
    img.src = encoded;
    img.alt = `${project.title} — photo ${currentGalleryIndex + 1} sur ${currentGallery.length}`;
    img.loading = 'eager';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    modalMedia.appendChild(img);
    updateGalleryUI();
  };

  const navigateGallery = (step) => {
    if (currentGallery.length <= 1) return;
    currentGalleryIndex = (currentGalleryIndex + step + currentGallery.length) % currentGallery.length;
    renderGallerySlide(visibleProjects[currentIndex]);
  };

  const renderModalContent = (project) => {
    modalMedia.innerHTML = '';
    currentGallery = Array.isArray(project.gallery) && project.gallery.length ? project.gallery : [];
    // Synchronise la slide initiale avec l'image de couverture si elle figure dans la galerie
    if (currentGallery.length) {
      const coverIndex = currentGallery.indexOf(project.mediaSrc);
      currentGalleryIndex = coverIndex >= 0 ? coverIndex : 0;
    } else {
      currentGalleryIndex = 0;
    }

    const mediaSrc = encodeMediaPath(project.mediaSrc || '');
    const posterSrc = encodeMediaPath(project.poster || project.thumbnail || '');
    const altText = deriveAlt(project);

    if (project.mediaType === 'video') {
      const video = document.createElement('video');
      video.src = mediaSrc;
      if (posterSrc) video.poster = posterSrc;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', altText);
      modalMedia.appendChild(video);
      updateGalleryUI();
    } else if (project.mediaType === 'iframe') {
      const iframe = document.createElement('iframe');
      iframe.src = mediaSrc;
      iframe.title = project.title;
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      modalMedia.appendChild(iframe);
      updateGalleryUI();
    } else if (currentGallery.length > 1) {
      renderGallerySlide(project);
    } else {
      const img = document.createElement('img');
      img.src = mediaSrc;
      img.alt = altText;
      img.loading = 'eager';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      modalMedia.appendChild(img);
      updateGalleryUI();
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
  if (galleryPrev) galleryPrev.addEventListener('click', () => navigateGallery(-1));
  if (galleryNext) galleryNext.addEventListener('click', () => navigateGallery(1));

  modalCta.addEventListener('click', () => {
    const serviceValue = modalCta.getAttribute('data-service-select');
    preselectService(serviceValue);
    closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') {
      if (currentGallery.length > 1) navigateGallery(-1);
      else navigateModal(-1);
    }
    if (event.key === 'ArrowRight') {
      if (currentGallery.length > 1) navigateGallery(1);
      else navigateModal(1);
    }
  });

  // Rendu initial
  renderGrid('all');
}

/* --------------------------------------------------------------------------
   6. Pré-sélection automatique du service depuis les cartes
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
    const mailSubject = encodeURIComponent(`Nouvelle demande — ${serviceVal}`);
    const mailBody = encodeURIComponent(waText);
    const mailUrl = `mailto:${SITE_CONFIG.email}?subject=${mailSubject}&body=${mailBody}`;

    statusBox.innerHTML = `
      <p><strong>Merci ${escapeHtml(nameVal)} !</strong> Votre demande pour <strong>${escapeHtml(serviceVal)}</strong> est prête.</p>
      <p>Envoyez-la directement via WhatsApp ou par email :</p>
      <div class="form-status-actions">
        <a class="form-status-wa" href="${waUrl}" target="_blank" rel="noopener noreferrer">
          Envoyer sur WhatsApp ↗
        </a>
        <a class="form-status-email" href="${mailUrl}">
          Envoyer par email ↗
        </a>
      </div>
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
