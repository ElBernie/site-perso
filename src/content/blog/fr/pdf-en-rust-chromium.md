---
title: 'Générer des PDF en Rust : Chromium ou pas Chromium ?'
description: "Navigateur headless, génération programmatique ou Typst : les trois familles d'outils pour produire des PDF en Rust, et le choix que j'ai fait pour mon API."
date: 2026-12-14
---

Je travaille en ce moment sur une API qui transforme des templates HTML et des données JSON en PDF : factures, contrats, rapports. Le serveur est écrit en Rust, et une question est revenue très tôt : faut-il vraiment embarquer un navigateur complet pour produire un simple PDF ? N'existe-t-il pas une crate qui fasse le travail ?

La réponse courte : tout dépend de ce que vous voulez générer. Il existe trois grandes familles d'approches, avec des compromis très différents.

## 1. Le rendu HTML par un navigateur

Si vos documents sont décrits en HTML et CSS, il faut un moteur capable de les mettre en page. Or le rendu HTML/CSS est un problème énorme : les navigateurs y consacrent des millions de lignes de code. Aucune crate Rust pure n'arrive aujourd'hui au même résultat sur des mises en page modernes (flexbox, grid, polices web).

Les options réalistes :

- **Chromium piloté par le Chrome DevTools Protocol.** La commande `Page.printToPDF` produit un PDF fidèle à ce que vous voyez à l'écran. En Rust, deux crates permettent de piloter Chromium : `headless_chrome`, à l'API synchrone, et `chromiumoxide`, entièrement asynchrone.
- **wkhtmltopdf.** Longtemps la solution par défaut, il repose sur un vieux moteur WebKit et le projet est archivé depuis 2023. Le CSS moderne y est mal supporté : je l'écarte pour un produit vendu sur la qualité du rendu.

## 2. La génération programmatique

Ici, pas de HTML : on construit le PDF directement en code.

- **`printpdf`** permet de placer du texte, des images et des formes à des coordonnées précises. C'est très rapide et sans dépendance externe, mais chaque mise en page se code à la main.
- **`pdf-writer`** descend encore d'un cran, au plus près du format PDF lui-même.

Cette approche convient bien aux documents à structure fixe, comme un certificat ou une facture au gabarit immuable. Elle devient vite pénible dès que la mise en page varie.

## 3. Typst, la voie du milieu

[Typst](https://typst.app) est un langage de composition de documents, écrit en Rust, qui compile directement en PDF avec une excellente typographie. Il peut être intégré comme bibliothèque, au prix d'un peu de plomberie. Sa limite pour mon cas : les templates s'écrivent en syntaxe Typst, alors que mes utilisateurs ont déjà des templates HTML.

## Mon choix : Chromium, avec chromiumoxide

Pour une API dont les utilisateurs envoient du HTML, le navigateur reste incontournable. J'utilisais déjà `headless_chrome` pour un projet de scraper, et je suis passé à `chromiumoxide` pour une raison simple : tout le serveur tourne sur Tokio, et une API nativement asynchrone évite d'avoir à encapsuler des appels bloquants.

Le cœur du rendu tient en quelques lignes :

```rust
use chromiumoxide::cdp::browser_protocol::page::PrintToPdfParams;
use chromiumoxide::{Browser, BrowserConfig};
use futures::StreamExt;

async fn render(html: &str) -> anyhow::Result<Vec<u8>> {
    let config = BrowserConfig::builder().build().map_err(anyhow::Error::msg)?;
    let (browser, mut handler) = Browser::launch(config).await?;
    tokio::spawn(async move { while handler.next().await.is_some() {} });

    let page = browser.new_page("about:blank").await?;
    page.set_content(html).await?;
    Ok(page.pdf(PrintToPdfParams::default()).await?)
}
```

Ce code est volontairement naïf : il lance un navigateur à chaque appel. En production, c'est l'erreur à éviter.

## La leçon principale : ne jamais relancer Chromium

Démarrer Chromium coûte plusieurs centaines de millisecondes, soit souvent plus que le rendu lui-même. La bonne approche consiste à lancer un petit **pool de navigateurs** au démarrage du worker, puis à réutiliser ces instances pour chaque job, en ouvrant et fermant simplement des onglets. Quelques précautions complètent le dispositif :

- limiter le nombre de rendus simultanés, car Chromium est gourmand en mémoire ;
- redémarrer une instance qui ne répond plus, plutôt que de laisser un job bloqué ;
- fixer la version de Chromium, pour qu'une mise à jour ne change pas du jour au lendemain le rendu des documents de vos clients.

## Et plus tard ?

Une architecture hybride a du sens à terme : Chromium pour les templates HTML riches, et `printpdf` pour les documents simples à structure fixe, quand la vitesse prime. Mais pour une première version, un seul pipeline bien maîtrisé vaut mieux que deux à moitié finis.

Si vous générez des PDF en Rust et avez fait d'autres choix, je serais curieux d'en discuter : mes coordonnées sont sur la [page À propos](../../about/#contact).
