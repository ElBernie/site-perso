---
title: 'Piloter Chromium depuis Rust en production'
description: "Pool d'instances, limite de concurrence, timeouts et nettoyage des onglets : les précautions pour utiliser chromiumoxide de façon fiable dans un service Rust."
date: 2026-12-14
---

Dans un [article précédent](../pdf-en-rust-chromium/), j'expliquais pourquoi j'utilise Chromium pour générer des PDF en Rust. Lancer un navigateur headless dans un script est simple. Le faire tourner des jours durant dans un service, sous charge, demande davantage de rigueur. Voici les points qui comptent, avec la crate `chromiumoxide`.

## 1. Lancer une fois, réutiliser toujours

Le démarrage de Chromium coûte cher. On lance donc les navigateurs au démarrage du service et on les garde en mémoire. Pour chaque tâche, on ouvre un onglet, on l'utilise, puis on le ferme.

```rust
let (browser, mut handler) = Browser::launch(config).await?;
tokio::spawn(async move {
    while handler.next().await.is_some() {}
});
```

Le `handler` est la boucle qui traite les messages du protocole DevTools. S'il n'est pas consommé en permanence, plus rien ne répond : c'est une erreur classique.

## 2. Limiter la concurrence

Chaque onglet consomme de la mémoire. Sans limite, un pic de requêtes peut saturer la machine. Un `Semaphore` de Tokio borne le nombre d'onglets ouverts simultanément :

```rust
use std::sync::Arc;
use tokio::sync::Semaphore;

let slots = Arc::new(Semaphore::new(4));

async fn render(browser: &Browser, slots: &Semaphore, html: &str) -> anyhow::Result<Vec<u8>> {
    let _permit = slots.acquire().await?;
    let page = browser.new_page("about:blank").await?;
    let result = async {
        page.set_content(html).await?;
        Ok::<_, anyhow::Error>(page.pdf(Default::default()).await?)
    }.await;
    let _ = page.close().await;
    result
}
```

La bonne valeur dépend de la mémoire disponible et des documents : elle se règle en mesurant, pas au hasard.

## 3. Toujours fermer l'onglet

Remarquez que `page.close()` est appelé quel que soit le résultat. Un onglet oublié à chaque erreur, c'est une fuite de mémoire lente qui finit par faire tomber le service. Le motif ci-dessus, qui capture le résultat avant de fermer, évite qu'un `?` ne court-circuite le nettoyage.

## 4. Mettre un timeout partout

Une page peut ne jamais finir de charger : une image distante qui ne répond pas, un script qui boucle. Chaque rendu doit avoir une durée maximale :

```rust
let pdf = tokio::time::timeout(Duration::from_secs(20), render(&browser, &slots, html))
    .await
    .map_err(|_| anyhow::anyhow!("rendu trop long"))??;
```

Au-delà, on abandonne la tâche et on renvoie une erreur claire à l'appelant, plutôt que de bloquer un emplacement du pool indéfiniment.

## 5. Surveiller la santé du navigateur

Un processus Chromium peut planter ou cesser de répondre. Quelques réflexes :

- détecter la fin de la boucle `handler` : elle signale que le navigateur est mort ;
- relancer l'instance concernée plutôt que tout le service ;
- recycler une instance après un certain nombre de rendus, pour repartir d'un état propre.

## 6. Maîtriser l'environnement

- **Fixer la version de Chromium**, dans l'image Docker par exemple, pour que le rendu ne change pas à la faveur d'une mise à jour.
- **Installer les polices** dont les documents ont besoin, sinon Chromium en substitue d'autres.
- **Attendre les polices web** avant d'imprimer, par exemple avec `page.evaluate("document.fonts.ready")`.
- **Ne pas faire confiance au HTML reçu** : si les contenus viennent d'utilisateurs, isolez le navigateur (conteneur, réseau restreint) pour qu'une page ne puisse pas atteindre vos services internes.

## En résumé

Chromium est un outil puissant mais lourd. Le traiter comme une ressource rare, avec un pool, des limites et des délais, suffit à le rendre fiable dans un service Rust.
