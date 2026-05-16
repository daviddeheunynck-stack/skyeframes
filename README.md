# SkyeFrames — Portfolio Next.js

Site portfolio professionnel pour SkyeFrames, monteur vidéo freelance spécialisé niches IA.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Framer Motion** — animations au scroll
- **Palette Teal Authority** — charte SkyeFrames

## Lancer en local

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## Pages

| Route | Page |
|-------|------|
| `/` | Accueil — Hero, stats, aperçu services, CTA |
| `/services` | Offres — 3 niveaux de prix, objections |
| `/projets` | Projets — Portfolio grid, processus de travail |
| `/contact` | Contact — Formulaire, email direct |

## Palette de couleurs

```css
--teal-800: #085041   /* Principal */
--teal-400: #1D9E75   /* Accent */
--teal-100: #9FE1CB   /* Clair */
--teal-50:  #E1F5EE   /* Fond clair */
--gray-900: #2C2C2A   /* Texte sombre */
```

## Typographie

- **DM Serif Display** — titres et display
- **Inter** — corps de texte et UI

## Déploiement

```bash
# Build de production
npm run build

# Déployer sur Vercel (recommandé)
npx vercel --prod
```

## Personnalisation

- Couleurs → `app/globals.css` (variables CSS)
- Contenu → directement dans chaque page `app/*/page.tsx`
- Logo → `components/Nav.tsx`
- Email de contact → `app/contact/page.tsx`
