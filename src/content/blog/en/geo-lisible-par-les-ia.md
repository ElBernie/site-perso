---
title: 'GEO: making a site readable for AI engines'
description: 'Clear content, structured data, llms.txt: what Generative Engine Optimization covers and the concrete steps to help AI assistants understand a site.'
date: 2026-12-14
---

A growing share of searches now goes through conversational assistants and engines that generate an answer rather than a list of links. This is called **GEO**, for *Generative Engine Optimization*: the practices that help these tools understand a site, and cite it as a source.

The field is young and the rules change fast. Here is what seems solid to me today.

## The foundation: technical SEO

Generative engines rely largely on classic search indexes and crawlers. Everything that helps traditional SEO therefore helps GEO too: complete server-rendered HTML, unique titles and descriptions, a sitemap, canonical URLs. Content that only appears after JavaScript runs may be invisible to some crawlers.

## Write to be cited

A language model extracts passages to build its answer. Some content lends itself to that better than others:

- **One idea per section**, with an explicit heading: the passage stays understandable once taken out of context.
- **Direct answers** at the start of a section, before the nuances.
- **Precise definitions and facts**: dates, versions, exact names. Vague statements are hard to cite.
- **An identifiable author**: a clear, consistent About page strengthens trust in the content.

These are, in the end, the rules of good web writing.

## Structured data

JSON-LD markup from [schema.org](https://schema.org) explicitly describes who the author is (`Person`), what the page is (`BlogPosting`, `WebSite`) and how entities relate. For a machine, it is unambiguous information, where text requires interpretation.

## The llms.txt file

[llms.txt](https://llmstxt.org) is a proposed convention: a Markdown file at the root of the site that summarises it and lists its important pages. The idea is to give models a concise entry point, without menus or scripts.

```markdown
# First Last

> Full-stack developer. Portfolio, résumé and technical blog.

## Pages

- [About](https://example.com/about/): background and skills
- [Projects](https://example.com/projects/): selected projects
- [Blog](https://example.com/blog/): technical posts
```

To be honest: it is not a standard, and nothing guarantees the main players read it. But it takes minutes to create, and on a static site it can be generated automatically at build time.

## Controlling AI crawler access

AI companies publish the names of their crawlers. The `robots.txt` file lets you allow or block them, separately from classic search engines. For a personal site that wants to be visible, letting them in is usually the right call. For a content publisher, the question is more delicate.

## Measuring

This is GEO's weak point: measurement tools are still scarce. A few signals remain usable: visits from AI assistant domains in your analytics, and regular tests where you ask assistants the questions your site answers.

## In short

GEO is not a revolution: a technically clean, well-structured, clearly written site is already well placed. Structured data and `llms.txt` add a cheap layer of explicitness, for readers who are now machines too.

<!-- TO COMPLETE: your experience with SEO/GEO on client projects, if you want to mention it. -->
