# LENSHOUSEPROD — Site Vitrine

Site vitrine one-page moderne, responsive (mobile-first), optimisé SEO et en dark mode cinématographique pour **LENSHOUSEPROD** (agence de production audiovisuelle, photographie, SMMA et studio podcast — Mohammedia, Casablanca & Rabat).

## Structure des fichiers

- `index.html` — Structure sémantique complète avec fallback HTML crawlable pour le portfolio, balises SEO (canonical, Open Graph, Twitter Card) et données structurées Schema.org (`Organization`, `LocalBusiness`, `ProfessionalService`, `WebSite`, `VideoObject`)
- `styles.css` — Direction artistique (`#0A0A0A` / `#141414` / `#F5F5F5` / accent `#EAB308`), typographies `Syne` / `Space Grotesk` / `Inter`, animations et responsive
- `script.js` — Configuration centralisée (`SITE_CONFIG` + `PROJECTS`), filtres portfolio, lightbox photo/vidéo/galerie, redirection des anciennes ancres (`#packs`, `#tarifs`, `#pricing` → `#contact`), menu burger mobile et validation du formulaire
- `assets/portfolio-manifest.js` — Inventaire exact Unicode-safe de `assets/Portfolio/`
- `robots.txt` — Directives d'exploration (indexation ouverte + référence `sitemap.xml`)
- `sitemap.xml` — Sitemap XML avec extensions `image:image` et `video:video`
- `404.html` — Page d'erreur personnalisée (`noindex, follow`)
- `vercel.json` — Redirections permanentes 301 des anciennes URLs `/packs`, `/tarifs`, `/pricing`, `/offres`, `/rates` vers `/#contact` + en-têtes sécurité & cache

## Personnalisation rapide

1. **Coordonnées officielles**  
   `+212663311208` (`tel:+212663311208` / `https://wa.me/212663311208`) et `lenshouseprod@gmail.com` (`mailto:lenshouseprod@gmail.com`).  
   Centralisées dans `SITE_CONFIG` en haut de `script.js` et synchronisées dans `index.html` (HTML + JSON-LD) et `404.html`.

2. **Domaine personnalisé**  
   Lors de la connexion d'un domaine (ex. `https://lenshouseprod.ma`), remplacez `https://lenshouseprod.vercel.app` dans `index.html`, `robots.txt` et `sitemap.xml`.

3. **Portfolio (`assets/Portfolio/`)**  
   Respectez la majuscule **P** pour les serveurs Linux/Vercel. Les espaces, accents et emojis sont encodés automatiquement par `encodeMediaPath()`.
   Pour de meilleures performances Core Web Vitals, compressez les vidéos MP4 > 15 Mo (H.264, `faststart`) et redimensionnez les photos brutes > 2000 px.
