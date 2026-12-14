---
title: 'GEO : rendre un site lisible par les moteurs IA'
description: "Contenu clair, données structurées, llms.txt : ce que recouvre le Generative Engine Optimization et les mesures concrètes pour qu'un site soit bien compris par les assistants IA."
date: 2026-12-14
---

Une part croissante des recherches passe désormais par des assistants conversationnels et des moteurs qui génèrent une réponse plutôt qu'une liste de liens. On parle de **GEO**, pour *Generative Engine Optimization* : l'ensemble des pratiques qui aident ces outils à comprendre un site, et à le citer comme source.

Le domaine est jeune et les règles évoluent vite. Voici ce qui me paraît solide aujourd'hui.

## Le socle : le SEO technique

Les moteurs génératifs s'appuient en grande partie sur des index de recherche classiques et sur des robots d'exploration. Tout ce qui sert le référencement traditionnel sert donc aussi le GEO : HTML complet côté serveur, titres et descriptions uniques, sitemap, URL canoniques. Un contenu qui n'apparaît qu'après exécution de JavaScript risque d'être invisible pour certains robots.

## Écrire pour être cité

Un modèle de langage extrait des passages pour construire sa réponse. Certains contenus s'y prêtent mieux que d'autres :

- **Une idée par section**, avec un intertitre explicite : le passage reste compréhensible une fois sorti de son contexte.
- **Des réponses directes** en début de section, avant les nuances.
- **Des définitions et des faits précis** : dates, versions, noms exacts. Le vague se cite mal.
- **Un auteur identifiable** : une page « À propos » claire et cohérente renforce la confiance accordée au contenu.

Ce sont, au fond, les règles de la bonne écriture web.

## Les données structurées

Le balisage JSON-LD de [schema.org](https://schema.org) décrit explicitement qui est l'auteur (`Person`), ce qu'est la page (`BlogPosting`, `WebSite`) et comment les entités sont liées. Pour une machine, c'est une information sans ambiguïté, là où le texte demande une interprétation.

## Le fichier llms.txt

[llms.txt](https://llmstxt.org) est une proposition de convention : un fichier Markdown placé à la racine du site, qui résume ce dernier et liste ses pages importantes. L'idée est d'offrir aux modèles une porte d'entrée concise, sans menus ni scripts.

```markdown
# Prénom Nom

> Développeur fullstack. Portfolio, CV et blog technique.

## Pages

- [À propos](https://exemple.fr/about/): parcours et compétences
- [Projets](https://exemple.fr/projects/): projets choisis
- [Blog](https://exemple.fr/blog/): articles techniques
```

Soyons honnêtes : ce n'est pas un standard, et rien ne garantit que les principaux acteurs le lisent. Mais il coûte quelques minutes à créer, et sur un site statique il peut être généré automatiquement au build.

## Contrôler l'accès des robots IA

Les éditeurs d'IA publient les noms de leurs robots d'exploration. Le fichier `robots.txt` permet de les autoriser ou de les bloquer, séparément des moteurs de recherche classiques. Pour un site personnel qui cherche à être visible, les laisser passer est généralement le bon choix. Pour un éditeur de contenus, la question est plus délicate.

## Mesurer

C'est le point faible du GEO : les outils de mesure sont encore rares. Quelques indices restent exploitables : les visites provenant de domaines d'assistants IA dans vos statistiques, et des tests réguliers en posant aux assistants les questions auxquelles votre site répond.

## En résumé

Le GEO n'est pas une rupture : un site techniquement propre, structuré et écrit clairement est déjà bien placé. Les données structurées et `llms.txt` ajoutent une couche d'explicite, peu coûteuse, pour des lecteurs qui sont désormais aussi des machines.

<!-- À COMPLÉTER : votre expérience du SEO/GEO sur des projets clients, si vous souhaitez l'évoquer. -->
