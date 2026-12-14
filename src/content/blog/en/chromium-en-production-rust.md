---
title: 'Driving Chromium from Rust in production'
description: 'Instance pool, concurrency limits, timeouts and tab cleanup: the precautions for using chromiumoxide reliably in a Rust service.'
date: 2026-12-14
---

In a [previous post](../pdf-en-rust-chromium/), I explained why I use Chromium to generate PDFs in Rust. Launching a headless browser in a script is easy. Keeping it running for days inside a service, under load, takes more discipline. Here are the points that matter, using the `chromiumoxide` crate.

## 1. Launch once, reuse always

Starting Chromium is expensive. So browsers are launched when the service starts and kept in memory. For each task, you open a tab, use it, then close it.

```rust
let (browser, mut handler) = Browser::launch(config).await?;
tokio::spawn(async move {
    while handler.next().await.is_some() {}
});
```

The `handler` is the loop that processes DevTools protocol messages. If it is not polled continuously, nothing responds anymore: a classic mistake.

## 2. Limit concurrency

Every tab uses memory. Without a limit, a spike in requests can exhaust the machine. A Tokio `Semaphore` caps the number of tabs open at once:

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

The right value depends on available memory and on the documents: tune it by measuring, not by guessing.

## 3. Always close the tab

Note that `page.close()` is called whatever the outcome. One forgotten tab per error is a slow memory leak that eventually takes the service down. The pattern above, which captures the result before closing, keeps a `?` from skipping the cleanup.

## 4. Put a timeout everywhere

A page may never finish loading: a remote image that never answers, a script stuck in a loop. Every render needs a maximum duration:

```rust
let pdf = tokio::time::timeout(Duration::from_secs(20), render(&browser, &slots, html))
    .await
    .map_err(|_| anyhow::anyhow!("render took too long"))??;
```

Past that, drop the task and return a clear error to the caller, rather than holding a pool slot forever.

## 5. Watch the browser's health

A Chromium process can crash or hang. A few habits:

- detect when the `handler` loop ends: it means the browser is gone;
- restart the affected instance rather than the whole service;
- recycle an instance after a number of renders, to start again from a clean state.

## 6. Control the environment

- **Pin the Chromium version**, in the Docker image for instance, so rendering doesn't change with an update.
- **Install the fonts** your documents need, otherwise Chromium substitutes others.
- **Wait for web fonts** before printing, for example with `page.evaluate("document.fonts.ready")`.
- **Don't trust incoming HTML**: if content comes from users, isolate the browser (container, restricted network) so a page cannot reach your internal services.

## In short

Chromium is powerful but heavy. Treating it as a scarce resource, with a pool, limits and deadlines, is enough to make it reliable inside a Rust service.
