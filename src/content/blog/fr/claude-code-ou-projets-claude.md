---
title: 'A-t-on encore besoin de Claude Code avec les nouveaux projets Claude ?'
description: "Coordinateur, fils parallèles, mémoire partagée : ce que changent les nouveaux projets Claude, ce qu'ils chargent ou non, ce qu'ils coûtent, et dans quels cas Claude Code seul reste le meilleur choix."
date: 2026-12-20
---

Anthropic a profondément refondu les projets Claude. Un projet n'est plus un dossier qui regroupe des conversations et des fichiers de référence : c'est une conversation unique avec un **coordinateur**, qui découpe le travail en **fils** (*threads*) et les exécute en parallèle dans le cloud. Annoncée en septembre 2026 pour une partie des abonnés, la nouvelle version est en bêta publique depuis décembre sur les offres Pro, Max, Ultra, Team et Enterprise.

Une question revient alors chez les développeurs : si l'on peut confier un objectif entier à un projet depuis un navigateur ou un téléphone, a-t-on encore besoin de Claude Code dans son terminal ? Pour y répondre, il faut regarder de près ce que sont réellement ces projets, ce qu'ils savent faire, et ce qu'ils ne font pas.

## Rappel : les visages de Claude Code

Claude Code est l'agent de code d'Anthropic. Il lit un dépôt, modifie des fichiers, lance des commandes et ouvre des pull requests. Il existe aujourd'hui sous plusieurs formes :

- **en local**, dans le terminal ou l'IDE : l'agent travaille directement sur votre machine, avec vos outils, votre configuration et vos accès ;
- **dans l'application de bureau**, qui offre la même chose avec une interface graphique ;
- **dans le cloud** (sessions web, sur claude.ai/code) : chaque session tourne dans un conteneur isolé, clone le dépôt depuis GitHub et continue de travailler quand vous fermez l'onglet.

Les nouveaux projets s'ajoutent à cette liste. Ils ne forment pas un produit concurrent : ils sont une manière d'**orchestrer** plusieurs sessions Claude Code.

## Comment fonctionne un nouveau projet

### Un coordinateur et des fils

On écrit dans une seule conversation, celle du projet. Claude y joue le rôle de coordinateur : il répond lui-même aux questions rapides et transforme le travail plus conséquent en fils. Chaque fil :

- est une **session Claude Code complète**, avec sa propre fenêtre de contexte ;
- travaille sur **sa propre branche**, dans sa propre copie du dépôt ;
- ouvre une **pull request** quand le travail s'y prête, puis la surveille : il corrige si la CI échoue et répond aux commentaires de relecture ;
- rend compte au coordinateur quand il a fini ou qu'il est bloqué.

Le coordinateur ne voit que les comptes rendus des fils, pas chacune de leurs étapes. On peut toutefois ouvrir un fil pour le suivre en détail, lui écrire directement ou l'interrompre.

### Un contexte posé une seule fois

C'est sans doute l'apport le plus important. Trois couches de contexte se transmettent automatiquement à chaque nouveau fil :

- les **instructions du projet** (jusqu'à 16 000 caractères) : l'équivalent d'un brief permanent, avec la branche de départ, la façon de vérifier le travail, ce qui nécessite votre accord ;
- la **mémoire du projet** : des notes que Claude écrit lui-même au fil des décisions (« ne jamais mentionner tel client », « le build doit passer avant chaque commit ») et que les fils suivants relisent au démarrage ;
- le **`CLAUDE.md`** de chaque dépôt, comme pour n'importe quelle session Claude Code.

S'ajoutent les fichiers, dossiers et dossiers Google Drive déposés dans le projet, ainsi que les connecteurs de votre compte claude.ai.

### Un tableau de bord

Le panneau *Overview* classe les fils par état : prêts à relire, en attente d'une réponse, en cours, en cours de fusion, inactifs, terminés. Un onglet regroupe les fichiers produits, un autre les **tâches planifiées** créées depuis le projet (un rapport hebdomadaire, une vérification quotidienne). Sur l'application de bureau, des notifications signalent un fil bloqué ou une question en attente.

### Des fils qui peuvent aussi tourner sur votre machine

Par défaut, les fils tournent dans le cloud. Pour une tâche qui a besoin d'une base de données locale, d'un émulateur ou d'une API derrière un VPN, on peut demander au coordinateur de lancer ce fil **sur son ordinateur**, via Remote Control. Ce fil utilise alors les outils, les serveurs MCP et la configuration Claude Code de la machine, mais il ne tourne que tant que l'ordinateur reste allumé et connecté.

## Un projet est construit sur Claude Code

Le point le plus souvent mal compris est là : un projet **ne remplace pas** Claude Code, il est **construit dessus**. Chaque fil est une session Claude Code ; le projet ajoute un coordinateur qui lance ces sessions à votre place, leur transmet le même contexte et suit leur avancement.

La documentation d'Anthropic situe d'ailleurs les projets parmi les autres façons de paralléliser le travail :

| Fonctionnalité | Qui lance les sessions | Portée |
| --- | --- | --- |
| Sous-agents | La session elle-même | Une tâche annexe, dans une session |
| Équipe d'agents (*agent teams*) | Une session du terminal | Une seule tâche, plusieurs coéquipiers |
| Worktrees et *agent view* | Vous | Plusieurs sessions locales côte à côte |
| Sessions cloud | Vous | Une tâche par session |
| Projet | Le coordinateur | Un objectif durable, plusieurs tâches |

La vraie question n'est donc pas « Claude Code ou les projets », mais : **voulez-vous piloter vous-même une session, ou déléguer l'orchestration de plusieurs sessions à un coordinateur ?**

## Ce qu'un fil cloud charge, et ce qu'il ignore

C'est le point technique qui pèse le plus dans le choix. Un fil cloud ne récupère **rien** de la configuration Claude Code de votre machine. Côté dépôt :

| Élément du dépôt | Chargé dans un fil cloud ? |
| --- | --- |
| `CLAUDE.md`, `.claude/CLAUDE.md`, `.claude/rules/` | Oui, au démarrage |
| Skills, agents et commandes sous `.claude/` | Oui, en général |
| Serveurs MCP déclarés dans `.mcp.json` | Non : il faut passer par les connecteurs claude.ai |
| Hooks de `.claude/settings.json` | Non |
| Règles de permission de `.claude/settings.json` | Non : le fil s'appuie sur le mode auto et vos validations |
| Variables `env` de `.claude/settings.json` | Non : elles viennent de l'environnement cloud du projet |

Concrètement, si votre flux de travail repose sur un hook qui formate le code après chaque modification, sur une règle qui interdit certaines commandes ou sur un serveur MCP interne, il ne s'appliquera pas dans le cloud. Il faut soit le reproduire autrement (connecteur, environnement cloud, instructions), soit faire tourner le fil en local.

Autre contrainte : pour le code, les projets fonctionnent avec **GitHub (github.com)** et l'application GitHub de Claude installée sur le dépôt. GitLab, Bitbucket et GitHub Enterprise Server ne sont pas pris en charge.

## Quand un projet est le bon outil

La documentation décrit quatre situations typiques :

1. **Un objectif qui couvre plusieurs dépôts** : appliquer une nouvelle configuration de lint à tous les services. Le coordinateur lance un fil par dépôt, chacun avec sa pull request.
2. **Un domaine que l'on alimente en continu** : les bugs, traces d'erreur et demandes de relecture d'un service, collés dans la conversation au fil de l'eau. Un piège noté en mémoire après une correction profite aux suivantes.
3. **Un chantier plus grand qu'une session** : construire ce que décrit une spécification, migrer une application hors d'un ORM obsolète. Le travail se découpe en fils, et les décisions prises au début atteignent les fils lancés plus tard.
4. **Un travail qui n'est pas du code** : un dossier de contrats ou un export de tickets de support sur lequel on revient avec de nouvelles questions.

À cela s'ajoute un usage très concret : **le travail asynchrone**. On lance plusieurs demandes depuis son téléphone, on ferme l'application, et on retrouve plus tard des pull requests prêtes à relire. Ce site, par exemple, a été construit sur plusieurs jours de cette façon : contenu, nom de domaine, référencement, refonte de l'interface, chaque chantier dans son fil.

## Quand Claude Code seul reste préférable

La documentation est tout aussi claire sur les cas où un projet n'est pas le bon choix.

**Une tâche qui tient en une séance.** « Corriger un test instable » ne justifie pas un coordinateur. Une session, locale ou cloud, suffit et coûte moins.

**Un travail où chaque tâche a besoin de votre machine.** Base locale, émulateur, réseau d'entreprise : si c'est le cas de toutes les tâches, une session locale (ou plusieurs, suivies avec *agent view*) est plus adaptée. Les fils locaux d'un projet sont pensés pour l'exception, pas pour la règle.

**La boucle courte et le contrôle fin.** En local, on voit chaque commande, on corrige la trajectoire immédiatement, on teste dans son propre environnement, avec ses propres hooks et permissions. Pour explorer un bug ou prototyper, cette proximité reste irremplaçable.

**Une tâche répétitive sans discussion.** « Publier un rapport de dépendances chaque lundi » relève d'une simple tâche planifiée, sans projet autour.

**Les environnements exclus de la bêta.** Les organisations avec une configuration HIPAA, une rétention de données nulle, des clés de chiffrement gérées par le client ou un accès via un fournisseur tiers comme Amazon Bedrock n'ont pas accès aux nouveaux projets pendant la bêta. Claude Code reste leur seule option.

## Le coût : le critère qu'on oublie

Les prix des abonnements ne changent pas, mais un projet consomme beaucoup plus vite qu'une session unique. Anthropic l'écrit sans détour : on atteint ses limites plus tôt avec un projet, surtout sur l'offre Pro. Trois postes consomment :

- **les fils en cours** : chacun est une session complète, et plusieurs tournent en même temps ;
- **le coordinateur**, qui utilise ses propres jetons pour lire les comptes rendus et décider de la suite ;
- **les fils qui surveillent une pull request**, qui se réveillent à chaque échec de CI ou commentaire.

Par défaut, un fil arrêté par une limite reprend tout seul quand elle se réinitialise, ce qui reporte sa consommation sur la fenêtre suivante. Pour garder la main :

- consulter l'onglet **Usage** des réglages du projet, qui détaille les jetons par fil ;
- demander au coordinateur de limiter le nombre de fils simultanés et de répondre lui-même aux petites questions ;
- choisir un modèle plus léger ou un niveau d'effort plus bas pour les fils qui n'en ont pas besoin ;
- démarrer un nouveau fil plutôt que relancer un fil inactif depuis longtemps, qui relirait toute sa conversation ;
- désactiver la reprise automatique si nécessaire.

## Bien démarrer avec un projet

Quelques pratiques évitent les déceptions :

- **Écrire des instructions de projet précises** : branche de départ, commande de vérification, conventions de nommage des pull requests, ce qui demande votre accord.
- **Commencer petit** : envoyer une première tâche réelle mais limitée, puis ouvrir le fil pour voir comment il a travaillé avant d'en lancer dix.
- **Donner une condition de fin claire** : un objectif flou produit des fils qui s'égarent, exactement comme avec un agent seul.
- **Entretenir la mémoire** : une décision notée il y a deux semaines peut ne plus être vraie. Les fichiers se relisent et se corrigent dans les réglages du projet.
- **Répondre aux validations dans le fil** : une demande d'autorisation s'affiche dans le fil concerné. Dire « vas-y » dans la conversation du projet ne la débloque pas.
- **Prévoir le temps de relecture** : plus de fils en parallèle, c'est plus de pull requests à relire. Le goulot d'étranglement se déplace vers le développeur, il ne disparaît pas.

## En résumé : comment choisir

| Situation | Outil conseillé |
| --- | --- |
| Objectif durable qui produit régulièrement des tâches | Projet |
| Plusieurs tâches indépendantes à lancer d'un coup | Projet |
| Même changement sur plusieurs dépôts GitHub | Projet |
| Suivre le travail depuis son téléphone, de façon asynchrone | Projet |
| Tâche courte, à suivre de près | Session Claude Code (locale ou cloud) |
| Exploration, prototypage, débogage interactif | Claude Code en local |
| Toutes les tâches ont besoin de la machine locale | Claude Code en local |
| Flux qui dépend de hooks, de permissions ou de MCP locaux | Claude Code en local |
| Dépôt hors de github.com | Claude Code en local |
| Tâche récurrente sans discussion | Tâche planifiée seule |

## Conclusion

Les nouveaux projets Claude ne rendent pas Claude Code obsolète : ils l'industrialisent. Ils excellent pour suivre un objectif dans la durée, partager un contexte entre plusieurs sessions, travailler en parallèle et reprendre le fil depuis n'importe où. Claude Code, lui, reste l'outil de la boucle courte, de la machine du développeur et de sa configuration, et il reste le moteur de chaque fil d'un projet.

La plupart des développeurs utiliseront donc les deux. Et la règle qui valait pour un agent seul vaut toujours pour dix agents en parallèle : rien n'est fusionné sans avoir été relu et compris.

Pour aller plus loin, la [documentation officielle des projets](https://code.claude.com/docs/fr/claude-projects) détaille la configuration, les limites et la consommation. Une méthode de travail avec un agent de code est décrite dans [un article précédent](/blog/coder-avec-claude-code/).
