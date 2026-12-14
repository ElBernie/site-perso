---
title: 'Scraper avec un Chrome headless : quand et comment'
description: "Requêtes HTTP simples ou navigateur headless ? Comment choisir, récupérer des pages rendues en JavaScript et scraper de façon responsable."
date: 2026-12-14
---

Extraire des données d'un site web semble simple : on télécharge la page, on lit le HTML. Mais une partie croissante du web est rendue côté client en JavaScript, et le HTML initial est presque vide. C'est là qu'intervient le navigateur headless. Encore faut-il savoir quand il est réellement nécessaire.

<!-- À COMPLÉTER : le contexte de votre projet de scraper, sans données sensibles. -->

## Commencer par le plus simple

Avant de lancer un navigateur, vérifiez trois choses :

1. **Existe-t-il une API officielle ou un export ?** C'est toujours la meilleure option : stable, documentée, autorisée.
2. **Les données sont-elles dans le HTML initial ?** Affichez le code source de la page (et non l'inspecteur, qui montre le DOM après exécution du JavaScript). Si les données y figurent, une simple requête HTTP suffit.
3. **La page appelle-t-elle une API en arrière-plan ?** L'onglet Réseau des outils de développement révèle souvent un point d'accès JSON. L'interroger directement est plus rapide et plus robuste que de parser du HTML.

Une requête HTTP coûte quelques millisecondes et quelques kilo-octets. Un navigateur coûte des centaines de mégaoctets. L'écart justifie de ne l'utiliser qu'en dernier recours.

## Quand le navigateur devient nécessaire

Le headless se justifie quand le contenu n'existe qu'après l'exécution de JavaScript, quand il faut interagir (cliquer, faire défiler, remplir un formulaire), ou quand on a besoin d'une capture d'écran ou d'un PDF.

En Rust, `headless_chrome` offre une API synchrone simple pour ce type d'usage :

```rust
use headless_chrome::Browser;

fn main() -> anyhow::Result<()> {
    let browser = Browser::default()?;
    let tab = browser.new_tab()?;
    tab.navigate_to("https://example.com")?;
    tab.wait_for_element("h1")?;
    let title = tab.find_element("h1")?.get_inner_text()?;
    println!("{title}");
    Ok(())
}
```

Pour un service asynchrone, `chromiumoxide` offre les mêmes possibilités sur Tokio. Côté Node.js, Puppeteer et Playwright sont les références.

## Attendre le bon moment

L'erreur la plus fréquente consiste à lire la page trop tôt. L'événement de chargement ne garantit pas que les données sont affichées. Mieux vaut attendre un élément précis (`wait_for_element`) qui n'apparaît qu'une fois le contenu chargé, plutôt qu'un délai fixe qui sera trop long ou trop court selon les jours.

## Écrire des sélecteurs robustes

Les classes CSS générées automatiquement (`.css-1x2y3z`) changent à chaque déploiement du site. Préférez, dans l'ordre : les attributs stables (`data-*`, `id`, `aria-label`), la structure sémantique (`article h2`), et en dernier recours le texte. Et prévoyez qu'un sélecteur finira par casser : un scraper doit signaler clairement qu'il ne trouve plus rien, plutôt que de renvoyer des données vides en silence.

## Scraper de façon responsable

- **Lire les conditions d'utilisation** du site et son fichier `robots.txt`.
- **Limiter le rythme** des requêtes : un scraper ne doit jamais dégrader le service qu'il consulte.
- **S'identifier** avec un User-Agent explicite quand c'est possible.
- **Respecter le RGPD** : collecter des données personnelles, même publiques, impose une base légale et des obligations.
- **Mettre en cache** pour ne pas télécharger deux fois la même page.

## En résumé

Le navigateur headless est un outil puissant, mais c'est le plus coûteux de la boîte. Commencez par chercher une API, puis le HTML brut, puis les appels réseau de la page. Réservez Chrome aux cas où rien d'autre ne fonctionne.
