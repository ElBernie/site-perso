---
title: 'Pourquoi je choisis TanStack Start plutôt qu’un autre framework React'
description: "Routage typé de bout en bout, fonctions serveur explicites, SSR choisi route par route, hébergement libre : les raisons qui me font préférer TanStack Start à Next.js ou React Router pour une application, et ses limites."
date: 2026-12-21
---

Ce site est construit avec Astro, et j'ai expliqué pourquoi dans [un article précédent](/blog/react-next-ou-astro/) : c'est un site de contenu, presque sans interactivité. Mais dès qu'il s'agit d'une **application** (un tableau de bord, un back-office, un SaaS avec des comptes utilisateurs), mon choix par défaut n'est plus Astro, et ce n'est pas non plus Next.js. C'est TanStack Start.

Ce choix n'a rien d'évident : Next.js reste le framework React le plus utilisé, celui que recommande la documentation de React et celui que la plupart des offres d'emploi mentionnent. Cet article détaille ce qui me fait pencher de l'autre côté, ce que j'accepte de perdre en échange, et les cas où je choisirais autre chose.

## TanStack Start en quelques mots

TanStack Start est un framework fullstack pour React (et Solid), développé par l'équipe derrière TanStack Query, TanStack Table et TanStack Router. Sa **version 1.0 est stable depuis le 13 octobre 2026**, après une longue période de bêta puis de release candidate. Il est publié sous licence MIT.

Concrètement, Start est construit sur trois briques :

- **TanStack Router** pour le routage, les loaders et la gestion de l'URL ;
- **Vite** (ou Rsbuild) pour le développement et la compilation ;
- **Nitro** pour le serveur et le déploiement sur différents hébergeurs.

Il ajoute par-dessus le rendu côté serveur (SSR) avec streaming, des **fonctions serveur** typées, un système de middleware partagé entre client et serveur, et des routes d'API.

## Le paysage en décembre 2026

Pour comparer honnêtement, voici les principales alternatives côté React :

- **Next.js** (version 16) : l'App Router, les Server Components par défaut, les Server Actions, un modèle de cache fondé sur `use cache` et les Cache Components, Turbopack comme outil de build. C'est le framework le plus complet et le plus répandu.
- **React Router v8**, en mode framework (l'héritier de Remix) : sorti en juin 2026, il rend le middleware standard et s'appuie sur Vite. Ses loaders et actions par route sont éprouvés.
- **React avec Vite**, sans framework : une application monopage (SPA) rendue entièrement dans le navigateur, à laquelle on ajoute soi-même un routeur et une bibliothèque de données.

Ce sont tous de bons outils. Ce qui les distingue, ce sont leurs choix par défaut, et ce sont précisément ces choix qui me font préférer Start.

## Raison n° 1 : le routage est typé de bout en bout

C'est la raison principale, et celle qu'on sous-estime tant qu'on ne l'a pas vécue. Avec TanStack Router, **chaque route est connue du compilateur TypeScript** : ses paramètres, ses paramètres de recherche (la *query string*), les données renvoyées par son loader et le contexte qu'elle reçoit.

Prenons une liste de factures filtrable :

```tsx
import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';

export const Route = createFileRoute('/factures/')({
  validateSearch: z.object({
    statut: z.enum(['toutes', 'payees', 'en-retard']).catch('toutes'),
    page: z.number().int().min(1).catch(1),
  }),
  loaderDeps: ({ search }) => ({ statut: search.statut, page: search.page }),
  loader: ({ deps }) => listerFactures({ data: deps }),
  component: Factures,
});
```

Les paramètres de l'URL sont **validés et typés** comme n'importe quelle entrée utilisateur. Une valeur invalide (`?page=abc`) retombe sur la valeur par défaut au lieu de faire planter la page. Et partout ailleurs dans l'application, un lien vers cette page est vérifié à la compilation :

```tsx
<Link to="/factures" search={{ statut: 'en-retard', page: 1 }}>
  Factures en retard
</Link>
```

Si je renomme la route, si je retire un statut ou si je me trompe de type, TypeScript le signale immédiatement, dans tous les fichiers concernés. Dans une application qui grandit, l'URL devient un véritable état de l'interface, fiable et partageable, plutôt qu'une chaîne de caractères qu'on espère correcte.

Next.js propose des liens typés de façon optionnelle (`typedRoutes`), mais les paramètres de recherche y restent de simples chaînes à valider soi-même. React Router v8 génère des types pour les paramètres de route et les loaders, ce qui est un vrai progrès, sans aller aussi loin sur la *query string*.

## Raison n° 2 : on sait où s'exécute le code

Avec l'App Router de Next.js, un composant est un Server Component par défaut, devient un Client Component avec la directive `"use client"`, et une fonction devient une Server Action avec `"use server"`. C'est élégant, mais la frontière entre serveur et client dépend de directives en haut des fichiers et de l'arbre des imports. Dans un gros projet, savoir ce qui s'exécute où demande une vigilance permanente.

TanStack Start fait le choix inverse : **des API explicites plutôt que des conventions**. Une fonction serveur se déclare comme telle :

```ts
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const listerFactures = createServerFn({ method: 'GET' })
  .validator(
    z.object({
      statut: z.enum(['toutes', 'payees', 'en-retard']),
      page: z.number().int().min(1),
    }),
  )
  .handler(async ({ data }) => {
    // Ce code ne s'exécute que sur le serveur.
    return db.factures.lister(data);
  });
```

On l'appelle depuis un loader ou un gestionnaire d'événement comme une fonction ordinaire ; Start la transforme en requête HTTP côté client. L'entrée est validée par le schéma, et le type de retour est inféré jusque dans le composant. Quand un comportement doit différer entre serveur et client, `createIsomorphicFn` permet de fournir les deux implémentations, et la branche inutile est retirée de chaque bundle.

Le résultat est un code un peu plus verbeux, mais qu'on peut **lire sans connaître les règles implicites** du framework. C'est un critère que je place très haut.

## Raison n° 3 : le SSR se choisit route par route

Une application n'a pas les mêmes besoins partout. La page d'accueil et les pages publiques doivent être rendues côté serveur pour le référencement. Un tableau de bord derrière une authentification, avec des graphiques qui utilisent des API du navigateur, n'a aucun intérêt à l'être.

Start permet de régler le rendu **par route**, avec l'option `ssr` :

- `true` (par défaut) : rendu complet côté serveur ;
- `'data-only'` : le serveur charge les données, le navigateur rend le composant ;
- `false` : tout se passe côté client.

```tsx
export const Route = createFileRoute('/tableau-de-bord')({
  ssr: 'data-only',
  loader: () => chargerStatistiques(),
  component: TableauDeBord,
});
```

Une fonction peut même décider au moment de la requête. Start propose aussi un mode SPA complet et le pré-rendu statique de certaines pages. On garde ainsi une seule base de code pour la partie marketing et la partie applicative, sans imposer le même modèle à toutes les pages.

## Raison n° 4 : les données et le cache restent sous contrôle

Le cache de Next.js a beaucoup évolué au fil des versions, et c'est l'un des sujets qui a causé le plus de confusion chez les développeurs : plusieurs couches, des comportements par défaut qui ont changé d'une version majeure à l'autre. Le modèle actuel, avec `use cache`, est plus clair, mais il reste un modèle propre à Next.js qu'il faut apprendre.

Dans Start, les loaders de TanStack Router ont un cache simple et prévisible, et pour les besoins plus avancés on branche **TanStack Query**, que beaucoup de développeurs React connaissent déjà : invalidation, rafraîchissement en arrière-plan, mises à jour optimistes, pagination. Rien de nouveau à apprendre, et le comportement est le même côté serveur et côté client.

## Raison n° 5 : Vite et un hébergement libre

Start s'appuie sur Vite et déploie via Nitro. Cela a deux conséquences concrètes :

- **l'écosystème Vite** est disponible tel quel : plugins, Vitest pour les tests, un serveur de développement rapide ;
- **l'hébergement n'est pas lié à une plateforme** : Cloudflare Workers, Netlify, Vercel, Railway, ou un simple serveur Node sur un VPS.

Ce dernier point compte pour moi. Je préfère héberger mes projets en Europe, souvent sur une machine que je gère moi-même. Next.js s'auto-héberge aussi, mais certaines fonctionnalités sont pensées d'abord pour Vercel, et il faut parfois du travail pour retrouver le même comportement ailleurs. Avec Start, aucun hébergeur n'est privilégié.

Côté performances, l'équipe a beaucoup travaillé sur le rendu serveur avant la 1.0 : son banc d'essai interne est passé de 427 à 2 357 requêtes par seconde, et un banc d'essai indépendant mené par Platformatic plaçait Start devant React Router en débit. Ce ne sont pas des chiffres qui décident à eux seuls d'un choix, mais ils montrent que la simplicité du modèle ne se paie pas en vitesse.

## Raison n° 6 : un code lisible, pour les humains comme pour les agents

Je travaille beaucoup avec des agents de code comme Claude Code. Un agent génère du code plus juste quand les règles sont explicites et vérifiées par le compilateur, et je relis plus vite un code dont la structure dit ce qu'il fait.

Un routage typé, des fonctions serveur déclarées comme telles, des schémas de validation à chaque frontière : tout cela forme un **filet de sécurité** qui attrape les erreurs, qu'elles viennent de moi ou d'un agent, avant qu'elles n'arrivent en production. Tanner Linsley, le créateur de TanStack, l'a d'ailleurs dit en présentant la 1.0 : le site tanstack.com a renoncé aux Server Components parce qu'ils rendaient le code plus difficile à comprendre, « pour nous comme pour nos modèles d'IA ».

## Ce que j'accepte de perdre

Aucun choix n'est gratuit. Voici les limites que je garde en tête :

- **Les Server Components sont expérimentaux.** Start les prend en charge, de façon optionnelle, mais Next.js reste bien plus mature sur ce modèle. Pour une application qui en tirerait vraiment parti (beaucoup de contenu rendu côté serveur, très peu de JavaScript envoyé au client), Next.js garde l'avantage.
- **Moins d'outils intégrés.** Next.js fournit l'optimisation d'images, le chargement des polices et la gestion des métadonnées. Avec Start, on s'appuie sur des bibliothèques ou sur l'écosystème Vite.
- **Un écosystème plus jeune.** Moins de tutoriels, moins de réponses toutes faites, moins de modèles de projets. La documentation progresse vite, mais on lit plus souvent le code source.
- **Une stabilité récente.** La 1.0 date d'octobre 2026, et la période de release candidate a connu plusieurs changements cassants (renommage de `.inputValidator()` en `.validator()`, retrait de `useSession`). Les versions s'enchaînent rapidement : il faut suivre le changelog.
- **Un marché de l'emploi plus étroit.** Les équipes qui recrutent sur Next.js sont bien plus nombreuses. Connaître les deux reste la meilleure position.

## Quand je choisirais autre chose

- **Un site de contenu** (blog, documentation, portfolio, site vitrine) : Astro, comme pour ce site.
- **Une application publique qui repose sur les Server Components**, ou une équipe déjà formée à Next.js : Next.js.
- **Une application Remix ou React Router existante** : React Router v8, la migration ne vaudrait pas son coût.
- **Une application purement interne, sans besoin de serveur** : React avec Vite et TanStack Router seul suffit souvent.

## En résumé

Je choisis TanStack Start parce que ses choix par défaut correspondent à la manière dont je construis des applications : **l'URL comme état typé**, **des frontières serveur explicites**, **un rendu adapté à chaque page** et **la liberté d'héberger où je veux**. J'échange une partie de l'écosystème et des fonctionnalités intégrées de Next.js contre un code plus prévisible, que je peux relire, faire évoluer et confier à un agent avec confiance.

Ce n'est pas le meilleur framework dans l'absolu. C'est celui dont les compromis me conviennent le mieux pour une application, aujourd'hui.

## Pour aller plus loin

- [Annonce de TanStack Start 1.0](https://tanstack.com/blog/tanstack-start-1-0) (blog TanStack, octobre 2026)
- [Documentation de TanStack Start](https://tanstack.com/start/latest)
- [Compte rendu d'InfoQ sur la sortie de la 1.0](https://www.infoq.com/news/2026/12/tanstack-start-v1-stable/) (décembre 2026)
