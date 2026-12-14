---
title: "Concevoir un outil de monitoring : les questions à se poser"
description: "Checks HTTP, faux positifs, alertes et stockage des séries temporelles : les choix de conception derrière un outil de surveillance de sites et d'API."
date: 2026-12-14
---

Un outil de monitoring semble trivial : on interroge une URL à intervalle régulier, et on prévient quelqu'un quand elle ne répond plus. En réalité, chaque étape cache des choix qui déterminent si l'outil sera utile ou s'il finira ignoré. Voici ceux que j'ai rencontrés en travaillant sur un projet personnel de ce type.

<!-- À COMPLÉTER : quelques mots sur PulseKit, son état actuel et ce qui vous a amené à le concevoir. -->

## Que vérifie-t-on vraiment ?

Un code HTTP 200 ne signifie pas que le service fonctionne. Une page d'erreur peut très bien renvoyer 200. Un check utile vérifie plusieurs choses :

- le **code de statut** attendu ;
- un **contenu** attendu dans la réponse (un mot-clé, un champ JSON) ;
- le **temps de réponse**, avec un seuil au-delà duquel on considère le service dégradé ;
- la **validité du certificat TLS** et sa date d'expiration, qu'il vaut mieux surveiller des semaines à l'avance.

## Éviter les faux positifs

Une alerte injustifiée à trois heures du matin, et l'on commence à ignorer les alertes. Quelques règles simples réduisent le bruit :

- **Confirmer avant d'alerter** : un seul échec peut venir d'un incident réseau passager. On relance la vérification, idéalement depuis un autre emplacement.
- **Vérifier depuis plusieurs régions** : si une seule sonde échoue, le problème vient peut-être d'elle, pas du site.
- **Distinguer « en panne » et « lent »** : ce ne sont pas les mêmes urgences.

## Planifier des milliers de vérifications

Avec un check par minute et par site, le nombre de requêtes grimpe vite. Un ordonnanceur naïf qui lance tout à la seconde zéro crée des pics inutiles. Mieux vaut répartir les vérifications sur l'intervalle, par exemple en décalant chaque check selon un hachage de son identifiant.

Un langage asynchrone est ici un vrai atout : en Rust avec Tokio, comme en Node.js, des milliers de requêtes en attente ne coûtent presque rien, puisqu'elles passent l'essentiel de leur temps à attendre le réseau.

## Stocker les mesures

Chaque vérification produit un point horodaté : statut, latence, région. C'est typiquement une **série temporelle**. Deux familles d'options :

- une base spécialisée comme **InfluxDB**, conçue pour ce type de données, avec des fonctions d'agrégation et de rétention intégrées ;
- **PostgreSQL**, éventuellement avec l'extension TimescaleDB, si l'on préfère une seule base pour tout.

Dans les deux cas, il faut penser à la **rétention** dès le départ : garder chaque mesure brute quelques jours, puis des agrégats (moyennes, percentiles) par heure ou par jour sur le long terme.

## Alerter intelligemment

Une alerte doit dire ce qui ne va pas, depuis quand, et où regarder. Elle doit aussi annoncer le retour à la normale. Les canaux varient selon les équipes : e-mail, SMS, messagerie, webhook. Un webhook générique permet de brancher tout le reste.

Une page de statut publique complète le dispositif : elle informe les utilisateurs sans qu'ils aient à contacter le support.

## Surveiller le surveillant

Dernier piège : si l'outil de monitoring tombe, plus personne n'est prévenu. Un battement de cœur envoyé à un service externe indépendant permet de détecter ce silence.

## En résumé

La partie technique, faire une requête HTTP, est la plus simple. La valeur d'un outil de monitoring tient à la qualité de ses alertes : peu nombreuses, fiables et exploitables.
