# Site perso

Site personnel bilingue (FR par défaut, EN sous `/en/`) : accueil, à propos / CV, projets et blog.
Construit avec [Astro](https://astro.build), déployé sur GitHub Pages.

## Développer en local

```sh
npm install
npm run dev      # http://localhost:4321/
npm run build    # génère dist/
```

## Où modifier quoi

| Contenu | Fichier |
| --- | --- |
| Textes de l'interface (FR/EN) | `src/i18n/ui.ts` |
| CV (expérience, formation, compétences) | `src/components/views/About.astro` |
| Projets | `src/data/projects.ts` |
| Liens de contact | `src/data/contact.ts` |
| Photo | `public/bernard.jpg` |
| Articles de blog | `src/content/blog/fr/*.md` et `src/content/blog/en/*.md` |
| Styles | `src/styles/global.css` |

Pour un article traduit, utiliser le **même nom de fichier** dans `fr/` et `en/` : le bouton de langue bascule alors entre les deux versions.

## Déploiement

Chaque push sur `main` lance `.github/workflows/deploy.yml`, qui publie le site sur
GitHub Pages (Settings → Pages → Source : GitHub Actions).

Domaine perso : https://bernardarroues.dev (fichier `public/CNAME`, `site` dans `astro.config.mjs`, Custom domain + Enforce HTTPS dans Settings → Pages).
