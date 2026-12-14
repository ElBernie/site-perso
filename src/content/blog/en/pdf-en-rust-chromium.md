---
title: 'Generating PDFs in Rust: Chromium or not?'
description: 'Headless browser, programmatic generation or Typst: the three families of tools for producing PDFs in Rust, and the choice I made for my API.'
date: 2026-12-14
---

I am currently building an API that turns HTML templates and JSON data into PDFs: invoices, contracts, reports. The server is written in Rust, and one question came up very early: do you really need to ship an entire browser to produce a simple PDF? Isn't there a crate for that?

The short answer: it depends on what you want to generate. There are three broad families of approaches, with very different trade-offs.

## 1. HTML rendering in a browser

If your documents are described in HTML and CSS, you need an engine that can lay them out. HTML/CSS rendering is a huge problem: browsers devote millions of lines of code to it. No pure Rust crate currently matches them on modern layouts (flexbox, grid, web fonts).

The realistic options:

- **Chromium driven through the Chrome DevTools Protocol.** The `Page.printToPDF` command produces a PDF that matches what you see on screen. In Rust, two crates can drive Chromium: `headless_chrome`, with a synchronous API, and `chromiumoxide`, which is fully asynchronous.
- **wkhtmltopdf.** Long the default choice, it relies on an old WebKit engine and the project has been archived since 2023. Modern CSS is poorly supported, so I rule it out for a product sold on rendering quality.

## 2. Programmatic generation

No HTML here: you build the PDF directly in code.

- **`printpdf`** lets you place text, images and shapes at precise coordinates. It is very fast and has no external dependency, but every layout has to be coded by hand.
- **`pdf-writer`** goes one level lower, close to the PDF format itself.

This approach works well for fixed-structure documents, such as a certificate or an invoice with an unchanging layout. It quickly becomes painful once layouts vary.

## 3. Typst, the middle ground

[Typst](https://typst.app) is a document typesetting language, written in Rust, that compiles straight to PDF with excellent typography. It can be embedded as a library, at the cost of some plumbing. Its limit for my use case: templates are written in Typst syntax, while my users already have HTML templates.

## My choice: Chromium, with chromiumoxide

For an API whose users send HTML, a browser is unavoidable. I was already using `headless_chrome` for a scraper project, and I switched to `chromiumoxide` for a simple reason: the whole server runs on Tokio, and a natively asynchronous API avoids wrapping blocking calls.

The core of the rendering fits in a few lines:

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

This code is deliberately naive: it launches a browser on every call. In production, that is the mistake to avoid.

## The main lesson: never relaunch Chromium

Starting Chromium takes several hundred milliseconds, often more than the rendering itself. The right approach is to launch a small **pool of browsers** when the worker starts, then reuse those instances for every job, simply opening and closing tabs. A few precautions round it off:

- cap the number of concurrent renders, because Chromium is memory-hungry;
- restart an instance that stops responding, rather than leaving a job stuck;
- pin the Chromium version, so that an update doesn't change how your customers' documents look overnight.

## What next?

A hybrid architecture makes sense in the long run: Chromium for rich HTML templates, and `printpdf` for simple fixed-structure documents when speed matters most. But for a first version, one well-understood pipeline beats two half-finished ones.

If you generate PDFs in Rust and made different choices, I would love to hear about it: my contact details are on the [About page](../../about/#contact).
