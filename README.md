# Lens House Prod — Site Vitrine

Site vitrine one-page moderne, responsive (mobile-first) et en dark mode cinématographique pour **Lens House Prod** (Mohammedia – Casablanca – Rabat).

## Structure des fichiers

- `index.html` — Structure sémantique complète (Navbar, Hero, Services, Le Studio, Portfolio, Packs, Contact, Modale, Bouton WhatsApp flottant)
- `styles.css` — Direction artistique (`#0A0A0A` / `#141414` / `#F5F5F5` / accent `#EAB308`), typographies `Syne` / `Space Grotesk` / `Inter`, animations et responsive
- `script.js` — Configuration centralisée, filtres du portfolio, lightbox vidéo/photo, menu burger mobile, validation du formulaire et animations au scroll
- `assets/` — Visuels cinématographiques du studio et du portfolio

## Personnalisation rapide

1. **Numéro WhatsApp & Instagram**  
   Ouvrez `script.js` et modifiez l'objet `SITE_CONFIG` tout en haut du fichier (`whatsappNumber`, `whatsappDisplay`, `instagramUrl`, `instagramHandle`).  
   Pensez également à remplacer `212600000000` dans les attributs `href` de secours de `index.html` (pour les navigateurs sans JS et le SEO).

2. **Vidéo showreel en fond du Hero**  
   Placez votre fichier compressé dans `assets/showreel.mp4` puis décommentez le bloc `<video>` dans la section `#accueil` de `index.html`.

3. **Photos du studio & Portfolio**  
   - Remplacez `assets/hero-studio.jpg` et `assets/studio-podcast.jpg` par vos vraies photos.
   - Modifiez ou ajoutez des projets dans le tableau `PROJECTS` dans `script.js`. Chaque projet supporte `mediaType: 'image'`, `'video'` (MP4 local) ou `'iframe'` (embed YouTube / Vimeo).

4. **Tarifs des Packs**  
   Recherchez `EDIT: Prix` dans `index.html` pour remplacer `[Prix] DH` ou `Sur devis`.

5. **Réception des emails du formulaire**  
   Le formulaire valide les champs côté client et propose un envoi instantané pré-rempli sur WhatsApp. Pour recevoir aussi les demandes par email, ajoutez un service comme Formspree ou Web3Forms dans l'attribut `action` du `<form id="contact-form">`.
