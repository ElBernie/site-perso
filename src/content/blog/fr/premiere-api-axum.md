---
title: 'Une première API web en Rust avec Axum'
description: "Routes, état partagé, extracteurs et gestion d'erreurs : les briques essentielles pour construire une API HTTP en Rust avec Axum."
date: 2026-12-14
---

[Axum](https://github.com/tokio-rs/axum) est un framework web maintenu par l'équipe de Tokio. Il s'appuie sur `hyper` pour HTTP et sur `tower` pour les middlewares. Son atout principal : des handlers qui sont de simples fonctions asynchrones, sans macro ni magie. Voici les briques à connaître pour une première API.

## Le point de départ

```toml
[dependencies]
axum = "0.8"
tokio = { version = "1", features = ["full"] }
serde = { version = "1", features = ["derive"] }
```

```rust
use axum::{routing::get, Router};

#[tokio::main]
async fn main() {
    let app = Router::new().route("/health", get(|| async { "ok" }));
    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
```

Un `Router` associe des chemins à des handlers. Depuis la version 0.8, les paramètres de chemin s'écrivent entre accolades : `/users/{id}`.

## Les extracteurs

Un handler déclare ce dont il a besoin dans ses arguments, et Axum se charge de l'extraire de la requête :

```rust
use axum::{extract::{Path, Query}, Json};
use serde::Deserialize;

#[derive(Deserialize)]
struct Pagination { page: Option<u32> }

#[derive(Deserialize)]
struct NewNote { text: String }

async fn get_note(Path(id): Path<u64>) -> String {
    format!("note {id}")
}

async fn list_notes(Query(p): Query<Pagination>) -> String {
    format!("page {}", p.page.unwrap_or(1))
}

async fn create_note(Json(body): Json<NewNote>) -> Json<NewNote> {
    Json(body)
}
```

Si l'extraction échoue (JSON invalide, paramètre au mauvais type), Axum répond directement avec une erreur 4xx, avant même d'appeler votre code. Seule contrainte : l'extracteur qui consomme le corps de la requête, comme `Json`, doit être le dernier argument.

## L'état partagé

Une connexion à la base de données ou une configuration se partage avec `State` :

```rust
use axum::extract::State;

#[derive(Clone)]
struct AppState { db: sqlx::PgPool }

async fn count(State(state): State<AppState>) -> String {
    // utiliser state.db ici
    "…".into()
}

let app = Router::new()
    .route("/count", get(count))
    .with_state(AppState { db: pool });
```

L'état doit implémenter `Clone`, car il est copié pour chaque requête. Un pool de connexions comme celui de `sqlx` est déjà peu coûteux à cloner ; pour le reste, on l'enveloppe dans un `Arc`.

## Gérer les erreurs proprement

Un handler peut renvoyer un `Result`, à condition que le type d'erreur sache se transformer en réponse HTTP. On définit donc son propre type :

```rust
use axum::{http::StatusCode, response::{IntoResponse, Response}};

enum ApiError {
    NotFound,
    Internal(anyhow::Error),
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        match self {
            ApiError::NotFound => (StatusCode::NOT_FOUND, "introuvable").into_response(),
            ApiError::Internal(e) => {
                tracing::error!("{e:#}");
                (StatusCode::INTERNAL_SERVER_ERROR, "erreur interne").into_response()
            }
        }
    }
}
```

Avec une implémentation de `From<anyhow::Error>`, l'opérateur `?` fonctionne alors dans tous les handlers, et les détails internes ne fuient jamais vers le client.

## Les middlewares

Comme Axum repose sur `tower`, les middlewares de `tower-http` s'ajoutent avec `.layer()` : journalisation des requêtes (`TraceLayer`), CORS, compression, limite de taille du corps, timeouts. Inutile de les réécrire.

## Pour aller plus loin

Le dépôt d'Axum contient un dossier [examples](https://github.com/tokio-rs/axum/tree/main/examples) très complet : authentification, WebSockets, tests, intégration avec une base de données. C'est la meilleure documentation après celle de [docs.rs](https://docs.rs/axum).

<!-- À COMPLÉTER : ce que vous construisez avec Axum et ce qui vous a fait le choisir. -->
