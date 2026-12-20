---
title: 'A-t-on encore besoin de Claude Code avec les nouveaux projets Claude ?'
description: "Les projets Claude confient un objectif entier à un coordinateur qui lance des sessions en parallèle. Faut-il pour autant abandonner Claude Code dans le terminal ? Mon retour après avoir construit ce site avec les deux."
date: 2026-12-20
---

Anthropic a refondu les projets Claude cet automne. Un projet n'est plus un simple dossier de conversations et de fichiers de référence : c'est une conversation unique avec un coordinateur, qui découpe le travail en fils (*threads*) et les exécute en parallèle dans le cloud. La version bêta est ouverte depuis décembre sur les offres Pro, Max, Ultra, Team et Enterprise.

Une question vient vite : si l'on peut confier tout un objectif à un projet depuis son navigateur ou son téléphone, a-t-on encore besoin de Claude Code dans le terminal ? J'ai construit et fait évoluer ce site avec les deux. Ma réponse courte : oui, mais pas pour les mêmes choses.

## Ce qui a changé

Dans la nouvelle version, on décrit un objectif (« ajouter un flux RSS », « corriger l'affichage mobile ») dans la conversation du projet. Le coordinateur répond lui-même aux questions rapides et transforme le travail plus long en fils. Chaque fil :

- est une **session Claude Code dans le cloud**, avec sa propre copie du dépôt et sa propre branche ;
- démarre avec les **instructions du projet** et une **mémoire partagée**, que Claude complète au fil des décisions ;
- lance les tests, ouvre une **pull request**, puis rend compte au coordinateur ;
- continue de tourner une fois l'ordinateur fermé.

Un panneau de suivi regroupe les fils en cours, ceux qui attendent une réponse et ceux qui sont prêts à être relus. On peut aussi planifier des tâches récurrentes depuis le projet.

## Ce n'est pas un remplaçant, c'est une surcouche

Le point le plus important est souvent mal compris : un projet ne remplace pas Claude Code, il est **construit dessus**. Chaque fil est une session Claude Code ; le coordinateur ne fait qu'organiser plusieurs sessions et leur transmettre le contexte. Le `CLAUDE.md` de chaque dépôt est d'ailleurs chargé au démarrage de chaque fil.

La vraie question n'est donc pas « Claude Code ou les projets », mais « une session que je pilote moi-même, sur ma machine, ou plusieurs sessions dans le cloud, pilotées par un coordinateur ».

## Où les projets sont nettement meilleurs

**La continuité.** Sur ce site, le travail s'est étalé sur plusieurs jours : squelette, contenu, nom de domaine, référencement, refonte de l'interface. Avec une session classique, chaque reprise commençait par réexpliquer le contexte. Avec un projet, les préférences (ton sobre, vouvoiement, contenus à ne jamais mentionner) sont notées une fois dans la mémoire, et chaque nouveau fil les applique.

**Le parallélisme.** Plusieurs demandes indépendantes partent en même temps, chacune sur sa branche, chacune avec sa pull request. Je relis ensuite les résultats un par un.

**Le travail à distance.** On peut lancer une tâche depuis son téléphone, fermer l'application et revenir plus tard à une pull request prête à relire. Pour un site personnel qu'on fait avancer le soir, c'est un vrai confort.

**Les tâches qui ne sont pas du code.** Un fil peut rédiger un article, analyser un export ou produire un document sans toucher à un dépôt.

## Où Claude Code en local garde l'avantage

**Tout ce qui a besoin de votre machine.** Une base de données locale, un émulateur, une API derrière un VPN, un outil installé uniquement chez vous : les fils cloud n'y ont pas accès. Un fil peut certes s'exécuter sur votre ordinateur via Remote Control, mais si *chaque* tâche en a besoin, la documentation elle-même recommande une session locale.

**Votre configuration.** Un fil cloud charge le `CLAUDE.md`, les *skills* et les commandes du dépôt, mais pas les serveurs MCP déclarés dans `.mcp.json`, ni les *hooks*, les règles de permission ou les variables d'environnement de `.claude/settings.json`. Si votre flux repose sur un hook qui formate le code ou bloque certaines commandes, il ne s'exécutera pas dans le cloud.

**La boucle courte.** Pour une tâche qui tient en une séance (corriger un test instable, renommer un module, explorer un bug), une session interactive reste plus directe. On voit chaque étape, on corrige la trajectoire immédiatement, on teste dans son propre environnement. Le projet, lui, ne transmet au coordinateur que les comptes rendus des fils, pas chaque étape.

**Le coût.** Chaque fil est une session complète, le coordinateur consomme ses propres jetons, et un fil qui surveille une pull request se réveille à chaque échec de CI ou commentaire. La documentation d'Anthropic le dit sans détour : on atteint ses limites d'usage plus vite avec un projet qu'avec une session unique, surtout sur l'offre Pro.

## Les pièges que j'ai rencontrés

- **Un objectif flou donne des fils qui s'égarent.** Comme avec un agent seul, une demande doit avoir une condition de fin claire.
- **La mémoire peut vieillir.** Une décision notée il y a deux semaines peut ne plus être vraie. Il faut la relire et la corriger de temps en temps.
- **La relecture ne disparaît pas.** Plus de fils en parallèle, c'est plus de pull requests à relire. Le goulot d'étranglement se déplace vers le développeur, il ne disparaît pas.

## Comment je répartis le travail

| Situation | Ce que j'utilise |
| --- | --- |
| Objectif qui s'étale sur plusieurs jours et produit des tâches | Projet |
| Plusieurs tâches indépendantes à lancer d'un coup | Projet |
| Tâche courte, à suivre de près | Claude Code en local (ou une session cloud seule) |
| Besoin d'une base locale, d'un VPN ou de mes hooks | Claude Code en local |
| Tâche répétitive sans discussion autour | Tâche planifiée seule |

## En résumé

Les nouveaux projets Claude ne rendent pas Claude Code obsolète : ils l'industrialisent. Ils excellent pour suivre un objectif dans la durée, lancer du travail en parallèle et le reprendre depuis n'importe où. Claude Code en local reste l'outil de la boucle courte, de la machine du développeur et de sa configuration. J'utilise donc les deux, et la règle qui s'appliquait à un agent seul s'applique toujours : rien n'est fusionné sans avoir été relu et compris.

Pour aller plus loin, la [documentation officielle des projets](https://code.claude.com/docs/fr/claude-projects) détaille ce que les fils chargent, leurs limites et la consommation d'usage. Ma méthode de travail avec un agent de code est décrite dans [un article précédent](/blog/coder-avec-claude-code/).
