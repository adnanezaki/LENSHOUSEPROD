# Lens House Prod — Site officiel (`https://lenshouseprod.com`)

Site vitrine multi-pages statique (zero framework, chargement ultra-rapide, mobile-first, WCAG 2.2 AA et SEO technique complet) pour **Lens House Prod** — Studio de production audiovisuelle, photographie éditoriale, SMMA et studio podcast basé à Mohammedia (axe Casablanca – Rabat, Maroc).

## Architecture des pages

- `/` (`index.html`) — Accueil cinématographique
- `/a-propos` (`a-propos.html`) — À propos, philosophie, valeurs & équipe
- `/services` (`services/index.html`) — Hub des 4 expertises
  - `/services/studio-podcast` — Location & production podcast à Mohammedia
  - `/services/production-audiovisuelle` — Films publicitaires, corporate, aftermovies & montage
  - `/services/photographie` — Photographie éditoriale, architecture, culinaire & événementielle
  - `/services/smma-publicite` — Gestion réseaux sociaux, Reels & campagnes Meta/TikTok Ads
- `/portfolio` (`portfolio/index.html`) — Galerie filtrable + 12 pages projets dédiées (`/portfolio/<slug>`)
- `/production-audiovisuelle-casablanca` — Page locale SEO Casablanca
- `/production-audiovisuelle-rabat` — Page locale SEO Rabat
- `/contact` (`contact.html`) — Formulaire sécurisé (validation + honeypot + anti-bot) & coordonnées
- `/mentions-legales` (`mentions-legales.html`) — Mentions légales & confidentialité
- `/404.html` — Page d'erreur personnalisée (`noindex, follow`)

## Remplacer la page Namecheap dans Google (`lenshouseprod.com`)

Actuellement, `https://www.lenshouseprod.com` affiche encore la page parking Namecheap dans Google. Après déploiement :

1. **Vercel → Domains** : ajoutez `lenshouseprod.com` (principal) et `www.lenshouseprod.com` (redirigé en 301 vers `lenshouseprod.com`).
2. **Namecheap → Advanced DNS** : supprimez les enregistrements parking (`URL Redirect` / ancienne IP) et configurez les enregistrements DNS fournis par Vercel (`A @ -> 76.76.21.21` et `CNAME www -> cname.vercel-dns.com`).
3. **Google Search Console** : validez la propriété domaine `lenshouseprod.com`, soumettez `https://lenshouseprod.com/sitemap.xml` et demandez l'indexation de `https://lenshouseprod.com/`.
4. **Google Business Profile** : liez le profil Google de Mohammedia vers `https://lenshouseprod.com` avec les mêmes coordonnées (`+212663311208`, `lenshouseprod@gmail.com`).

## Placeholders vérifiables à compléter avant lancement

Aucune donnée fictive n'a été inventée. Complétez ces éléments clairement identifiés sur le site :
- **Témoignages clients vérifiés** (`index.html`)
- **Histoire de création, noms & portraits d'équipe** (`a-propos.html`)
- **Briefs détaillés / résultats chiffrés vérifiés** sur les études de cas (`portfolio/*.html`)
- **Informations légales** (`mentions-legales.html` : ICE, RC, adresse exacte si publique)
- **Endpoint API formulaire** (optionnel : ajoutez votre URL Formspree HTTPS dans `SITE_CONFIG.formEndpoint` dans `script.js` pour un envoi direct sans passer par WhatsApp/email).
- **Optimisation médias** : convertissez les 6 visuels `assets/*.jpg` (~512–643 Ko) en WebP/AVIF (< 150 Ko) lors de votre prochain export studio pour un gain LCP supplémentaire.
