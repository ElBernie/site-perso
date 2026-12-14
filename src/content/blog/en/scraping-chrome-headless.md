---
title: 'Scraping with headless Chrome: when and how'
description: 'Plain HTTP requests or a headless browser? How to choose, fetch JavaScript-rendered pages and scrape responsibly.'
date: 2026-12-14
---

Extracting data from a website looks simple: download the page, read the HTML. But a growing part of the web is rendered client-side in JavaScript, and the initial HTML is almost empty. That is where a headless browser comes in. You still need to know when it is really necessary.

<!-- TO COMPLETE: the context of your scraper project, without sensitive data. -->

## Start with the simplest option

Before launching a browser, check three things:

1. **Is there an official API or export?** It is always the best option: stable, documented, allowed.
2. **Is the data in the initial HTML?** View the page source (not the inspector, which shows the DOM after JavaScript has run). If the data is there, a plain HTTP request is enough.
3. **Does the page call an API in the background?** The Network tab of the developer tools often reveals a JSON endpoint. Querying it directly is faster and sturdier than parsing HTML.

An HTTP request costs a few milliseconds and a few kilobytes. A browser costs hundreds of megabytes. That gap justifies keeping it as a last resort.

## When the browser becomes necessary

Headless is justified when content only exists after JavaScript runs, when you need to interact (click, scroll, fill a form), or when you need a screenshot or a PDF.

In Rust, `headless_chrome` offers a simple synchronous API for this kind of use:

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

For an async service, `chromiumoxide` offers the same capabilities on Tokio. On the Node.js side, Puppeteer and Playwright are the references.

## Wait for the right moment

The most common mistake is reading the page too early. The load event does not guarantee the data is displayed. It is better to wait for a specific element (`wait_for_element`) that only appears once content has loaded, rather than a fixed delay that will be too long or too short depending on the day.

## Write sturdy selectors

Auto-generated CSS classes (`.css-1x2y3z`) change with every deployment of the site. Prefer, in order: stable attributes (`data-*`, `id`, `aria-label`), semantic structure (`article h2`), and text only as a last resort. And expect that a selector will eventually break: a scraper should clearly report that it no longer finds anything, rather than silently returning empty data.

## Scrape responsibly

- **Read the site's terms of use** and its `robots.txt` file.
- **Throttle** your requests: a scraper must never degrade the service it reads.
- **Identify yourself** with an explicit User-Agent when possible.
- **Respect data protection law** (GDPR in Europe): collecting personal data, even public, requires a legal basis and comes with obligations.
- **Cache** so you never download the same page twice.

## In short

A headless browser is a powerful tool, but it is the most expensive one in the box. Look for an API first, then the raw HTML, then the page's network calls. Keep Chrome for cases where nothing else works.
