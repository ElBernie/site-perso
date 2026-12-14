---
title: 'React, Next.js or Astro: choosing for the project'
description: 'Interactive app, content site or something in between: the criteria for choosing between plain React, Next.js and Astro, illustrated by the choice made for this site.'
date: 2026-12-14
---

React, Next.js and Astro are often presented as competitors. In reality, they serve different needs, and the right choice mostly depends on one question: is your project primarily an **application** or primarily a **content site**?

## Plain React: the app in the browser

React is a UI library, not a full framework. Used on its own, with a tool such as Vite, it produces an application rendered entirely in the browser (SPA).

**Good fit for:** a dashboard behind authentication, an internal tool, a back office. SEO doesn't matter there, and interactivity is everywhere.

**Less suited to:** a public site that must be indexed and display quickly, since the browser has to download and run the JavaScript before showing anything. For routing and data fetching, you add libraries such as TanStack Router and TanStack Query.

## Next.js: the complete React framework

Next.js adds server-side rendering, static generation, file-based routing and API routes to React. With the App Router and Server Components, some components run only on the server, which reduces the JavaScript sent to the client.

**Good fit for:** a public application that needs both SEO and a lot of interactivity, such as e-commerce, a SaaS with marketing pages, or a platform with user accounts.

**Keep in mind:** Next.js's richness comes with complexity. Several rendering modes, several layers of caching: you need to understand where each piece of code runs. And some features are designed first for hosting on Vercel, even though self-hosting remains possible.

## Astro: content first

By default, Astro generates static HTML **with no client-side JavaScript**. Interactive parts are "islands": React, Vue or Svelte components hydrated individually, and only when needed.

```astro
---
import Counter from '../components/Counter.jsx';
---
<h1>Static page</h1>
<Counter client:visible />
```

Here, only the counter loads JavaScript, and only once it becomes visible.

**Good fit for:** a blog, documentation, a portfolio, a brochure site. Typed content collections, Markdown authoring and excellent default performance make it a very effective tool.

**Less suited to:** an application where almost everything is interactive and shared across pages.

## The choice for this site

This site is a bilingual portfolio and blog: content, hardly any interactivity, a strong need for SEO and static hosting. Astro was the obvious choice. Posts are plain Markdown files validated by a schema, and the whole site deploys as a folder of HTML files.

For a business application with authentication and real-time data, I would have chosen very differently.

## A quick grid

- **Mostly content, few interactions:** Astro.
- **Public app, SEO and interactivity:** Next.js.
- **Private app, interactive throughout:** React with Vite.

None of these tools is the best in absolute terms. The right one is the one whose defaults match your project.
