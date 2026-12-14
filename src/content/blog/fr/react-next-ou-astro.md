---
title: 'React, Next.js ou Astro : choisir selon le projet'
description: "Application interactive, site à contenu ou entre les deux : les critères pour choisir entre React seul, Next.js et Astro, illustrés par le choix fait pour ce site."
date: 2026-12-14
---

React, Next.js et Astro sont souvent présentés comme des concurrents. En réalité, ils répondent à des besoins différents, et le bon choix dépend surtout d'une question : votre projet est-il d'abord une **application** ou d'abord un **site de contenu** ?

## React seul : l'application dans le navigateur

React est une bibliothèque d'interface, pas un framework complet. Utilisé seul, avec un outil comme Vite, il produit une application rendue entièrement dans le navigateur (SPA).

**Adapté à :** un tableau de bord derrière une authentification, un outil interne, un back-office. Le référencement n'y compte pas, et l'interactivité est partout.

**Moins adapté à :** un site public qui doit être indexé et s'afficher vite, car le navigateur doit télécharger et exécuter le JavaScript avant d'afficher quoi que ce soit. Pour le routage et la récupération de données, il faut ajouter des bibliothèques, comme TanStack Router et TanStack Query.

## Next.js : le framework React complet

Next.js ajoute à React le rendu côté serveur, la génération statique, le routage par fichiers et des routes d'API. Avec l'App Router et les Server Components, une partie des composants s'exécute uniquement côté serveur, ce qui réduit le JavaScript envoyé au client.

**Adapté à :** une application publique qui a besoin à la fois de référencement et de beaucoup d'interactivité, comme un e-commerce, un SaaS avec des pages marketing ou une plateforme avec des comptes utilisateurs.

**À garder en tête :** la richesse de Next.js a un coût en complexité. Plusieurs modes de rendu, plusieurs niveaux de cache : il faut comprendre où s'exécute chaque morceau de code. Et certaines fonctionnalités sont pensées d'abord pour l'hébergement sur Vercel, même si l'auto-hébergement reste possible.

## Astro : le contenu d'abord

Astro génère par défaut du HTML statique, **sans JavaScript côté client**. Les parties interactives sont des « îlots » : des composants React, Vue ou Svelte hydratés individuellement, et seulement s'il le faut.

```astro
---
import Counter from '../components/Counter.jsx';
---
<h1>Page statique</h1>
<Counter client:visible />
```

Ici, seul le compteur charge du JavaScript, et seulement quand il devient visible.

**Adapté à :** un blog, une documentation, un portfolio, un site vitrine. Les collections de contenu typées, l'écriture en Markdown et les performances excellentes par défaut en font un outil très efficace.

**Moins adapté à :** une application où presque tout est interactif et partagé entre les pages.

## Le choix pour ce site

Ce site est un portfolio et un blog bilingue : du contenu, presque pas d'interactivité, un fort besoin de référencement et un hébergement statique. Astro s'imposait. Les articles sont de simples fichiers Markdown, validés par un schéma, et le site entier se déploie comme un dossier de fichiers HTML.

Pour une application métier avec authentification et données en temps réel, j'aurais choisi tout autrement.

## Une grille rapide

- **Surtout du contenu, peu d'interactions :** Astro.
- **Application publique, SEO et interactivité :** Next.js.
- **Application privée, tout interactif :** React avec Vite.

Aucun de ces outils n'est le meilleur dans l'absolu. Le bon est celui dont les choix par défaut correspondent à votre projet.
