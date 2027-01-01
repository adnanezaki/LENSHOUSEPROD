/* ==========================================================================
   LENS HOUSE PROD — JavaScript partagé (multi-pages)
   Domaine : https://lenshouseprod.com
   ========================================================================== */

const SITE_CONFIG = {
  brand: 'Lens House Prod',
  domain: 'https://lenshouseprod.com',
  phoneNumber: '+212663311208',
  whatsappNumber: '212663311208',
  email: 'lenshouseprod@gmail.com',
  instagramUrl: 'https://instagram.com/lenshouseprod',
  instagramHandle: '@lenshouseprod',
  formEndpoint: '', // Optionnel : ajoutez votre endpoint Formspree/API HTTPS
  defaultWhatsappMessage:
    'Bonjour Lens House Prod, je souhaite discuter d’un projet.',
};

function buildWhatsappUrl(message) {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(message || SITE_CONFIG.defaultWhatsappMessage);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initScrollReveal();
  initPortfolioFilter();
  initVideoFacades();
  initCaseGallery();
  initFaqAccordion();
  initContactForm();
  initFooterYear();
});

/* Header scroll state */
function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  if (header.classList.contains('is-solid')) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* Mobile menu drawer */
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
    setOpen(!burger.classList.contains('is-open'));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      burger.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 980 && menu.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

/* Scroll reveal animations */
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
    { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* Portfolio page category / format filter */
function initPortfolioFilter() {
  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('[data-project-card]'));
  const countEl = document.getElementById('portfolio-count');
  if (!buttons.length || !cards.length) return;

  const applyFilter = (filter) => {
    let visible = 0;
    cards.forEach((card) => {
      const cat = card.getAttribute('data-category') || '';
      const media = card.getAttribute('data-media') || '';
      const match =
        filter === 'all' ||
        (filter === 'media:video' && media === 'video') ||
        (filter === 'media:image' && media === 'image') ||
        cat === filter;
      card.hidden = !match;
      if (match) visible += 1;
    });
    if (countEl) {
      countEl.textContent = `${visible} réalisation${visible > 1 ? 's' : ''}`;
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyFilter(filter);
    });
  });

  // Support initial ?cat=... query param
  const params = new URLSearchParams(window.location.search);
  const initial = params.get('cat');
  if (initial) {
    const targetBtn = buttons.find((b) => b.getAttribute('data-filter') === initial);
    if (targetBtn) targetBtn.click();
  }
}

/* Click-to-load video facades (Core Web Vitals friendly) */
function initVideoFacades() {
  document.querySelectorAll('[data-video-embed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const embedUrl = btn.getAttribute('data-video-embed');
      const title = btn.getAttribute('data-video-title') || 'Lecture vidéo';
      if (!embedUrl) return;
      const iframe = document.createElement('iframe');
      iframe.src = embedUrl;
      iframe.title = title;
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.loading = 'eager';
      btn.replaceWith(iframe);
    });
  });
}

/* Case study gallery renderer + Lightbox backed by portfolio-manifest.js */
function initCaseGallery() {
  const grid = document.getElementById('case-gallery-grid');
  if (!grid) return;

  const folderKey = grid.getAttribute('data-manifest-folder');
  const projectTitle = grid.getAttribute('data-project-title') || 'Lens House Prod';
  const manifest = window.PORTFOLIO_MEDIA_MANIFEST || {};
  const images = (manifest[folderKey] && manifest[folderKey].images) || [];
  if (!images.length) return;

  const showAllBtn = document.getElementById('gallery-load-more');
  const initialCount = 12;
  let rendered = 0;

  const modal = document.getElementById('gallery-modal');
  const modalImg = document.getElementById('gallery-modal-img');
  const modalCounter = document.getElementById('gallery-modal-counter');
  const modalCaption = document.getElementById('gallery-modal-caption');
  const closeBtn = document.getElementById('gallery-modal-close');
  const prevBtn = document.getElementById('gallery-modal-prev');
  const nextBtn = document.getElementById('gallery-modal-next');
  let activeIndex = 0;
  let lastTrigger = null;

  const openAt = (index) => {
    if (!modal || !modalImg) return;
    activeIndex = (index + images.length) % images.length;
    modalImg.src = images[activeIndex];
    modalImg.alt = `${projectTitle} — photo ${activeIndex + 1} sur ${images.length}`;
    if (modalCounter) modalCounter.textContent = `${activeIndex + 1} / ${images.length}`;
    if (modalCaption) modalCaption.textContent = projectTitle;
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      if (closeBtn) closeBtn.focus();
    });
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      if (!modal.classList.contains('is-open')) modal.hidden = true;
      if (lastTrigger) lastTrigger.focus();
    }, 220);
  };

  const appendBatch = (count) => {
    const slice = images.slice(rendered, rendered + count);
    slice.forEach((src, offset) => {
      const idx = rendered + offset;
      const thumbSrc = src.includes('sz=w1600')
        ? src.replace('sz=w1600', 'sz=w800')
        : src;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-item';
      btn.setAttribute('aria-label', `Agrandir photo ${idx + 1} de ${projectTitle}`);
      btn.innerHTML = `<img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(
        projectTitle
      )} — photo ${idx + 1}" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
      btn.addEventListener('click', () => {
        lastTrigger = btn;
        openAt(idx);
      });
      grid.appendChild(btn);
    });
    rendered += slice.length;
    if (showAllBtn) {
      if (rendered >= images.length) {
        showAllBtn.hidden = true;
      } else {
        showAllBtn.textContent = `Afficher les ${images.length - rendered} photos restantes`;
      }
    }
  };

  appendBatch(initialCount);

  if (showAllBtn) {
    showAllBtn.hidden = rendered >= images.length;
    showAllBtn.addEventListener('click', () => appendBatch(images.length));
  }

  if (modal) {
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.querySelectorAll('[data-modal-close]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });
    if (prevBtn) prevBtn.addEventListener('click', () => openAt(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => openAt(activeIndex + 1));
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') openAt(activeIndex - 1);
      if (e.key === 'ArrowRight') openAt(activeIndex + 1);
    });
  }
}

/* Accessible FAQ Accordion */
function initFaqAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');
  if (!triggers.length) return;

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });
}

/* Contact form with validation, honeypot & timing spam protection */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusBox = document.getElementById('form-status');
  if (!form || !statusBox) return;

  const loadedAt = Date.now();
  const serviceSelect = document.getElementById('service');

  // Pre-select service via ?service=...
  const params = new URLSearchParams(window.location.search);
  const preService = params.get('service');
  if (preService && serviceSelect) {
    const match = Array.from(serviceSelect.options).find(
      (opt) => opt.value.toLowerCase() === preService.toLowerCase()
    );
    if (match) serviceSelect.value = match.value;
  }

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('error-name'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Veuillez indiquer votre nom complet.'),
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('error-email'),
      validate: (v) => {
        const s = v.trim();
        if (!s) return 'Veuillez indiquer votre adresse email.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)
          ? ''
          : 'Adresse email invalide.';
      },
    },
    phone: {
      input: document.getElementById('phone'),
      error: document.getElementById('error-phone'),
      validate: (v) => {
        const s = v.trim();
        if (!s) return '';
        return s.replace(/[^\d]/g, '').length >= 8
          ? ''
          : 'Veuillez saisir un numéro de téléphone valide.';
      },
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('error-message'),
      validate: (v) =>
        v.trim().length >= 15
          ? ''
          : 'Merci de détailler votre projet (15 caractères minimum).',
    },
  };

  Object.values(fields).forEach(({ input, error }) => {
    if (!input) return;
    input.addEventListener('input', () => {
      input.classList.remove('is-invalid');
      if (error) error.textContent = '';
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusBox.hidden = true;

    // Anti-spam 1: Honeypot
    const hp = form.querySelector('input[name="website"]');
    if (hp && hp.value.trim() !== '') {
      statusBox.textContent = 'Votre message a bien été traité.';
      statusBox.hidden = false;
      form.reset();
      return;
    }

    // Anti-spam 2: Minimum human fill time (2.5s)
    if (Date.now() - loadedAt < 2500) {
      statusBox.textContent = 'Merci de patienter une seconde avant d’envoyer votre message.';
      statusBox.hidden = false;
      return;
    }

    let valid = true;
    Object.values(fields).forEach(({ input, error, validate }) => {
      if (!input) return;
      const err = validate(input.value);
      if (error) error.textContent = err;
      input.classList.toggle('is-invalid', Boolean(err));
      if (err) valid = false;
    });

    if (!valid) {
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const nameVal = fields.name.input.value.trim();
    const emailVal = fields.email.input.value.trim();
    const phoneVal = fields.phone.input ? fields.phone.input.value.trim() : '';
    const companyVal = document.getElementById('company')
      ? document.getElementById('company').value.trim()
      : '';
    const serviceVal = serviceSelect ? serviceSelect.value : 'Projet sur mesure';
    const cityVal = document.getElementById('city')
      ? document.getElementById('city').value.trim()
      : '';
    const messageVal = fields.message.input.value.trim();

    const summary = [
      'Bonjour Lens House Prod,',
      `Nom : ${nameVal}`,
      companyVal ? `Entreprise / Marque : ${companyVal}` : null,
      `Email : ${emailVal}`,
      phoneVal ? `Téléphone : ${phoneVal}` : null,
      cityVal ? `Ville : ${cityVal}` : null,
      `Service : ${serviceVal}`,
      `Message : ${messageVal}`,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsappUrl(summary);
    const mailUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `Demande de devis — ${serviceVal}`
    )}&body=${encodeURIComponent(summary)}`;

    const endpoint = form.getAttribute('data-endpoint') || SITE_CONFIG.formEndpoint;
    if (endpoint && endpoint.startsWith('https://')) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: nameVal,
            company: companyVal,
            email: emailVal,
            phone: phoneVal,
            city: cityVal,
            service: serviceVal,
            message: messageVal,
          }),
        });
        if (res.ok) {
          statusBox.innerHTML = `<p><strong>Merci ${escapeHtml(
            nameVal
          )} !</strong> Votre demande pour <strong>${escapeHtml(
            serviceVal
          )}</strong> a bien été envoyée. Nous revenons vers vous rapidement.</p>`;
          statusBox.hidden = false;
          form.reset();
          return;
        }
      } catch {
        // Fallback propre vers WhatsApp / email
      }
    }

    statusBox.innerHTML = `
      <p><strong>Merci ${escapeHtml(
        nameVal
      )} !</strong> Votre demande pour <strong>${escapeHtml(
      serviceVal
    )}</strong> est prête à être envoyée.</p>
      <p>Choisissez votre canal préféré pour une réponse directe :</p>
      <div class="form-status-actions">
        <a class="form-status-wa" href="${waUrl}" target="_blank" rel="noopener noreferrer">Envoyer sur WhatsApp ↗</a>
        <a class="form-status-email" href="${mailUrl}">Envoyer par email ↗</a>
      </div>
    `;
    statusBox.hidden = false;
    form.reset();
    statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function initFooterYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = String(new Date().getFullYear());
}
