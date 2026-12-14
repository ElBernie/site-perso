---
title: "Le SEO technique d'un site statique, point par point"
description: "Balises title et description, canonical, hreflang, sitemap, données structurées : la liste des réglages techniques qui aident un site statique à être bien indexé."
date: 2026-12-14
---

Un site statique part avec de bons atouts pour le référencement : il est rapide, son HTML est complet dès le premier octet, et il n'y a pas de rendu côté client à attendre. Mais les moteurs de recherche ont besoin de quelques indications supplémentaires pour bien comprendre ses pages. Voici celles que j'ai mises en place sur ce site, construit avec Astro.

## 1. Un titre et une description par page

Chaque page doit avoir sa propre balise `<title>` et sa propre `<meta name="description">`. Réutiliser la même description partout est une erreur courante : le moteur ne sait plus distinguer les pages, et réécrit lui-même l'extrait affiché dans les résultats.

Un titre efficace tient en une soixantaine de caractères et commence par ce qui distingue la page. Une description utile résume le contenu en une ou deux phrases, pour donner envie de cliquer.

## 2. L'URL canonique

La même page peut être accessible par plusieurs adresses : avec ou sans barre oblique finale, avec des paramètres de suivi, en HTTP et en HTTPS. La balise canonique indique laquelle fait foi :

```html
<link rel="canonical" href="https://exemple.fr/blog/mon-article/" />
```

## 3. Les versions linguistiques avec hreflang

Pour un site bilingue, chaque page déclare ses équivalents dans les autres langues, ainsi qu'une version par défaut :

```html
<link rel="alternate" hreflang="fr" href="https://exemple.fr/blog/" />
<link rel="alternate" hreflang="en" href="https://exemple.fr/en/blog/" />
<link rel="alternate" hreflang="x-default" href="https://exemple.fr/blog/" />
```

Les annotations doivent être réciproques : si la page française pointe vers l'anglaise, l'anglaise doit pointer vers la française.

## 4. Le sitemap et le robots.txt

Le fichier `sitemap.xml` liste les pages à indexer. Avec Astro, l'intégration `@astrojs/sitemap` le génère au moment du build. Le fichier `robots.txt`, placé à la racine du domaine, indique son emplacement :

```
User-agent: *
Allow: /

Sitemap: https://exemple.fr/sitemap-index.xml
```

Détail à connaître : `robots.txt` n'est lu qu'à la racine d'un domaine. Un site hébergé dans un sous-dossier, comme une page GitHub de projet, ne peut pas en avoir. C'est une raison de plus de passer à un nom de domaine personnalisé.

## 5. Les données structurées

Le format JSON-LD décrit le contenu d'une page dans un vocabulaire que les moteurs comprennent : [schema.org](https://schema.org). Pour un article de blog, le type `BlogPosting` précise le titre, la date, l'auteur et la langue :

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Mon article",
  "datePublished": "2026-12-14",
  "author": { "@type": "Person", "name": "Prénom Nom" },
  "inLanguage": "fr"
}
</script>
```

Le [test des résultats enrichis](https://search.google.com/test/rich-results) de Google permet de vérifier le balisage.

## 6. Le partage sur les réseaux

Les balises Open Graph (`og:title`, `og:description`, `og:image`, `og:url`) contrôlent l'aperçu affiché quand un lien est partagé. Une image de 1200 × 630 pixels convient à la plupart des plateformes.

## 7. La performance et l'accessibilité

Un site statique est rapide par nature, mais quelques points restent à surveiller : images dimensionnées et compressées, polices hébergées localement, structure de titres cohérente (un seul `h1`), textes alternatifs sur les images. Lighthouse, intégré aux outils de développement de Chrome, en donne un bon aperçu.

## En résumé

Aucun de ces réglages ne remplace un contenu utile. Mais ils garantissent que ce contenu sera correctement compris, indexé et présenté. Et sur un site statique, une fois en place dans le gabarit, ils s'appliquent automatiquement à chaque nouvelle page.
