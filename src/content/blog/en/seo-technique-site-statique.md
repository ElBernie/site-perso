---
title: 'Technical SEO for a static site, step by step'
description: 'Title and description tags, canonical, hreflang, sitemap, structured data: the technical settings that help a static site get indexed properly.'
date: 2026-12-14
---

A static site starts with good assets for search: it is fast, its HTML is complete from the first byte, and there is no client-side rendering to wait for. But search engines need a few extra hints to understand its pages properly. Here are the ones I set up on this site, built with Astro.

## 1. One title and description per page

Every page needs its own `<title>` tag and its own `<meta name="description">`. Reusing the same description everywhere is a common mistake: the engine can no longer tell pages apart, and rewrites the snippet shown in results itself.

An effective title is around sixty characters and starts with what makes the page distinct. A useful description sums up the content in one or two sentences, to make people want to click.

## 2. The canonical URL

The same page can be reachable at several addresses: with or without a trailing slash, with tracking parameters, over HTTP and HTTPS. The canonical tag says which one is authoritative:

```html
<link rel="canonical" href="https://example.com/blog/my-post/" />
```

## 3. Language versions with hreflang

On a bilingual site, each page declares its equivalents in the other languages, plus a default version:

```html
<link rel="alternate" hreflang="fr" href="https://example.com/blog/" />
<link rel="alternate" hreflang="en" href="https://example.com/en/blog/" />
<link rel="alternate" hreflang="x-default" href="https://example.com/blog/" />
```

Annotations must be reciprocal: if the French page points to the English one, the English page must point back.

## 4. Sitemap and robots.txt

The `sitemap.xml` file lists the pages to index. With Astro, the `@astrojs/sitemap` integration generates it at build time. The `robots.txt` file, at the root of the domain, points to it:

```
User-agent: *
Allow: /

Sitemap: https://example.com/sitemap-index.xml
```

One detail worth knowing: `robots.txt` is only read at the root of a domain. A site hosted in a subfolder, such as a GitHub project page, cannot have one. One more reason to move to a custom domain.

## 5. Structured data

The JSON-LD format describes a page's content in a vocabulary search engines understand: [schema.org](https://schema.org). For a blog post, the `BlogPosting` type specifies the title, date, author and language:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "My post",
  "datePublished": "2026-12-14",
  "author": { "@type": "Person", "name": "First Last" },
  "inLanguage": "en"
}
</script>
```

Google's [Rich Results Test](https://search.google.com/test/rich-results) lets you check the markup.

## 6. Social sharing

Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`) control the preview shown when a link is shared. A 1200 × 630 pixel image suits most platforms.

## 7. Performance and accessibility

A static site is fast by nature, but a few points still need care: sized and compressed images, self-hosted fonts, a consistent heading structure (a single `h1`), alt text on images. Lighthouse, built into Chrome's developer tools, gives a good overview.

## In short

None of these settings replaces useful content. But they make sure that content is properly understood, indexed and presented. And on a static site, once they are in the template, they apply automatically to every new page.
