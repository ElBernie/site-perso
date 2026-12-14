---
title: 'Développer avec Claude Code : ma méthode'
description: "Contexte, découpage des tâches, relecture : comment travailler efficacement avec un agent de code comme Claude Code, et ce qu'il vaut mieux garder pour soi."
date: 2026-12-14
---

Les agents de code ne se contentent plus de compléter une ligne : ils lisent un dépôt, modifient plusieurs fichiers, lancent les tests et proposent une pull request. J'utilise Claude Code, notamment pour construire ce site. Voici la méthode à laquelle je suis arrivé, et les limites que je m'impose.

<!-- À COMPLÉTER : depuis quand vous l'utilisez, et sur quels types de projets. -->

## Donner du contexte, une fois pour toutes

Un agent ne connaît de votre projet que ce qu'il peut lire. Claude Code charge automatiquement un fichier `CLAUDE.md` à la racine du dépôt : c'est l'endroit pour décrire la stack, les commandes utiles (build, tests, lint), les conventions et les pièges connus.

```markdown
# Projet
- Astro, contenu en Markdown dans src/content/
- Build : npm run build (doit passer avant tout commit)
- Textes visibles en français, vouvoiement
```

Quelques lignes précises valent mieux qu'un long document. Si l'agent répète une erreur, c'est souvent qu'une règle manque dans ce fichier.

## Découper, puis demander un plan

Une demande vague donne un résultat vague. Je découpe le travail en tâches que je pourrais moi-même relire en quelques minutes : un composant, un endpoint, une migration. Pour une tâche plus large, je demande d'abord un plan, que je corrige avant toute modification du code. Corriger un plan coûte bien moins cher que corriger une implémentation.

## Laisser l'agent vérifier son travail

L'agent est bien plus fiable quand il peut constater lui-même le résultat : lancer les tests, compiler, exécuter le linter, ouvrir la page dans un navigateur. Un projet avec une bonne commande de vérification, rapide et sans ambiguïté, tire beaucoup plus de profit d'un agent. Écrire les tests avant de demander l'implémentation est une excellente façon de cadrer la tâche.

## Relire comme on relit un collègue

Tout ce que produit l'agent passe par une pull request que je relis. Je cherche en particulier :

- des **changements hors sujet**, ajoutés au passage ;
- des **tests affaiblis** pour qu'ils passent, plutôt que du code corrigé ;
- des **dépendances** ajoutées sans nécessité ;
- des **API inventées** ou une version de bibliothèque qui n'est pas la bonne.

Si je ne comprends pas un changement, il n'est pas fusionné. C'est la règle la plus importante.

## Ce que je délègue volontiers

- le code répétitif : formulaires, mappings, types générés à partir d'un schéma ;
- les migrations mécaniques, comme le passage à une nouvelle version d'une bibliothèque ;
- l'exploration d'une base de code inconnue (« où est géré tel cas ? ») ;
- les premiers jets de tests et de documentation.

## Ce que je garde pour moi

- les choix d'architecture et de modèle de données ;
- tout ce qui touche à la sécurité : authentification, permissions, secrets ;
- la décision finale de mettre en production.

## En résumé

Un agent de code n'est ni magique ni dangereux par nature : il amplifie la qualité du cadre qu'on lui donne. Un projet bien documenté, testable et découpé en petites tâches en tire le meilleur. Et la responsabilité du code reste celle du développeur qui le fusionne.
