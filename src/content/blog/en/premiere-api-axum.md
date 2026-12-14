---
title: 'A first web API in Rust with Axum'
description: 'Routes, shared state, extractors and error handling: the essential building blocks for an HTTP API in Rust with Axum.'
date: 2026-12-14
---

[Axum](https://github.com/tokio-rs/axum) is a web framework maintained by the Tokio team. It relies on `hyper` for HTTP and on `tower` for middleware. Its main strength: handlers are plain async functions, with no macros and no magic. Here are the building blocks you need for a first API.

## The starting point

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

A `Router` maps paths to handlers. Since version 0.8, path parameters are written in braces: `/users/{id}`.

## Extractors

A handler declares what it needs in its arguments, and Axum extracts it from the request:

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

If extraction fails (invalid JSON, wrongly typed parameter), Axum answers with a 4xx error before your code is even called. One constraint: the extractor that consumes the request body, such as `Json`, must be the last argument.

## Shared state

A database pool or configuration is shared with `State`:

```rust
use axum::extract::State;

#[derive(Clone)]
struct AppState { db: sqlx::PgPool }

async fn count(State(state): State<AppState>) -> String {
    // use state.db here
    "…".into()
}

let app = Router::new()
    .route("/count", get(count))
    .with_state(AppState { db: pool });
```

The state must implement `Clone`, since it is cloned for each request. A connection pool such as `sqlx`'s is already cheap to clone; anything else goes inside an `Arc`.

## Handling errors cleanly

A handler can return a `Result`, as long as the error type knows how to become an HTTP response. So you define your own:

```rust
use axum::{http::StatusCode, response::{IntoResponse, Response}};

enum ApiError {
    NotFound,
    Internal(anyhow::Error),
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        match self {
            ApiError::NotFound => (StatusCode::NOT_FOUND, "not found").into_response(),
            ApiError::Internal(e) => {
                tracing::error!("{e:#}");
                (StatusCode::INTERNAL_SERVER_ERROR, "internal error").into_response()
            }
        }
    }
}
```

With a `From<anyhow::Error>` implementation, the `?` operator then works in every handler, and internal details never leak to the client.

## Middleware

Because Axum is built on `tower`, the middleware from `tower-http` plugs in with `.layer()`: request logging (`TraceLayer`), CORS, compression, body size limits, timeouts. No need to rewrite them.

## Going further

The Axum repository has a very complete [examples](https://github.com/tokio-rs/axum/tree/main/examples) folder: authentication, WebSockets, testing, database integration. It is the best documentation after [docs.rs](https://docs.rs/axum).

<!-- TO COMPLETE: what you are building with Axum and why you chose it. -->
