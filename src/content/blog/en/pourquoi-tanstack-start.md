---
title: 'Why I choose TanStack Start over other React frameworks'
description: 'End-to-end typed routing, explicit server functions, SSR chosen per route, hosting freedom: why I prefer TanStack Start to Next.js or React Router for an application, and where it falls short.'
date: 2026-12-21
---

This site is built with Astro, and I explained why in [an earlier post](/en/blog/react-next-ou-astro/): it is a content site with almost no interactivity. But as soon as I am building an **application** (a dashboard, a back office, a SaaS with user accounts), my default choice is no longer Astro, and it is not Next.js either. It is TanStack Start.

That choice is far from obvious: Next.js is still the most widely used React framework, the one the React documentation recommends and the one most job offers mention. This post explains what tips the balance the other way for me, what I accept to give up in exchange, and when I would pick something else.

## TanStack Start in a nutshell

TanStack Start is a full-stack framework for React (and Solid), built by the team behind TanStack Query, TanStack Table and TanStack Router. **Version 1.0 has been stable since October 13, 2026**, after a long beta and release-candidate period. It is MIT licensed.

In practice, Start is built on three pieces:

- **TanStack Router** for routing, loaders and URL handling;
- **Vite** (or Rsbuild) for development and builds;
- **Nitro** for the server and for deploying to various hosts.

On top of that it adds server-side rendering (SSR) with streaming, typed **server functions**, middleware shared between client and server, and API routes.

## The landscape in December 2026

To compare fairly, here are the main React alternatives:

- **Next.js** (version 16): the App Router, Server Components by default, Server Actions, a caching model based on `use cache` and Cache Components, and Turbopack as the build tool. It is the most complete and most widespread framework.
- **React Router v8** in framework mode (the heir to Remix): released in June 2026, it makes middleware standard and builds on Vite. Its per-route loaders and actions are battle-tested.
- **React with Vite**, no framework: a single-page application (SPA) rendered entirely in the browser, to which you add a router and a data library yourself.

They are all good tools. What sets them apart are their defaults, and those defaults are exactly why I prefer Start.

## Reason 1: routing is typed end to end

This is the main reason, and one that is easy to underestimate until you have lived with it. With TanStack Router, **every route is known to the TypeScript compiler**: its params, its search params (the query string), the data its loader returns and the context it receives.

Take a filterable list of invoices:

```tsx
import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';

export const Route = createFileRoute('/invoices/')({
  validateSearch: z.object({
    status: z.enum(['all', 'paid', 'overdue']).catch('all'),
    page: z.number().int().min(1).catch(1),
  }),
  loaderDeps: ({ search }) => ({ status: search.status, page: search.page }),
  loader: ({ deps }) => listInvoices({ data: deps }),
  component: Invoices,
});
```

URL parameters are **validated and typed** like any other user input. An invalid value (`?page=abc`) falls back to the default instead of crashing the page. And everywhere else in the app, a link to this page is checked at compile time:

```tsx
<Link to="/invoices" search={{ status: 'overdue', page: 1 }}>
  Overdue invoices
</Link>
```

If I rename the route, remove a status or get a type wrong, TypeScript flags it immediately, in every affected file. In a growing application, the URL becomes a real, reliable and shareable piece of UI state, rather than a string you hope is correct.

Next.js offers opt-in typed links (`typedRoutes`), but search params remain plain strings you validate yourself. React Router v8 generates types for route params and loaders, which is real progress, without going as far on the query string.

## Reason 2: you know where code runs

With the Next.js App Router, a component is a Server Component by default, becomes a Client Component with the `"use client"` directive, and a function becomes a Server Action with `"use server"`. It is elegant, but the boundary between server and client depends on directives at the top of files and on the import tree. In a large project, knowing what runs where takes constant attention.

TanStack Start makes the opposite choice: **explicit APIs rather than conventions**. A server function is declared as such:

```ts
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const listInvoices = createServerFn({ method: 'GET' })
  .validator(
    z.object({
      status: z.enum(['all', 'paid', 'overdue']),
      page: z.number().int().min(1),
    }),
  )
  .handler(async ({ data }) => {
    // This code only ever runs on the server.
    return db.invoices.list(data);
  });
```

You call it from a loader or an event handler like an ordinary function; Start turns it into an HTTP request on the client. The input is validated by the schema, and the return type is inferred all the way into the component. When behaviour must differ between server and client, `createIsomorphicFn` lets you provide both implementations, and the unused branch is stripped from each bundle.

The result is slightly more verbose code, but code you can **read without knowing the framework's implicit rules**. I rank that criterion very highly.

## Reason 3: SSR is chosen route by route

An application does not have the same needs everywhere. The home page and public pages should be server-rendered for search engines. A dashboard behind authentication, with charts that use browser APIs, gains nothing from it.

Start lets you set rendering **per route** with the `ssr` option:

- `true` (default): full server rendering;
- `'data-only'`: the server loads the data, the browser renders the component;
- `false`: everything happens on the client.

```tsx
export const Route = createFileRoute('/dashboard')({
  ssr: 'data-only',
  loader: () => loadStats(),
  component: Dashboard,
});
```

A function can even decide at request time. Start also offers a full SPA mode and static prerendering for selected pages. You keep a single codebase for the marketing side and the application side, without forcing the same model on every page.

## Reason 4: data and caching stay under control

Next.js caching has changed a lot across versions, and it is one of the topics that has confused developers the most: several layers, defaults that changed from one major version to the next. The current model, with `use cache`, is clearer, but it is still a Next.js-specific model you have to learn.

In Start, TanStack Router loaders have a simple, predictable cache, and for more advanced needs you plug in **TanStack Query**, which many React developers already know: invalidation, background refetching, optimistic updates, pagination. Nothing new to learn, and behaviour is the same on the server and the client.

## Reason 5: Vite and hosting freedom

Start builds on Vite and deploys through Nitro. That has two concrete consequences:

- **the Vite ecosystem** is available as is: plugins, Vitest for testing, a fast dev server;
- **hosting is not tied to one platform**: Cloudflare Workers, Netlify, Vercel, Railway, or a plain Node server on a VPS.

That last point matters to me. I prefer hosting my projects in Europe, often on a machine I manage myself. Next.js can be self-hosted too, but some features are designed for Vercel first, and matching the same behaviour elsewhere sometimes takes work. With Start, no host is favoured.

On performance, the team did a lot of work on server rendering before 1.0: its internal benchmark went from 427 to 2,357 requests per second, and an independent benchmark by Platformatic put Start ahead of React Router on throughput. Those numbers alone should not decide anything, but they show the simpler model does not come at the cost of speed.

## Reason 6: readable code, for humans and agents alike

I work a lot with coding agents such as Claude Code. An agent writes more accurate code when the rules are explicit and checked by the compiler, and I review code faster when its structure says what it does.

Typed routing, server functions declared as such, validation schemas at every boundary: together they form a **safety net** that catches mistakes, whether mine or an agent's, before they reach production. Tanner Linsley, TanStack's creator, said as much when presenting 1.0: tanstack.com dropped Server Components because they made the code harder to reason about, "for us and for our AI models".

## What I accept to give up

No choice is free. Here are the limits I keep in mind:

- **Server Components are experimental.** Start supports them as an opt-in, but Next.js is far more mature on that model. For an application that would really benefit from it (lots of server-rendered content, very little JavaScript sent to the client), Next.js keeps the edge.
- **Fewer built-in tools.** Next.js ships image optimisation, font loading and metadata handling. With Start, you rely on libraries or on the Vite ecosystem.
- **A younger ecosystem.** Fewer tutorials, fewer ready-made answers, fewer starter templates. The documentation is improving fast, but you read the source code more often.
- **Recent stability.** 1.0 dates from October 2026, and the release-candidate period brought several breaking changes (`.inputValidator()` renamed to `.validator()`, `useSession` removed). Releases come quickly: you have to follow the changelog.
- **A narrower job market.** Far more teams hire for Next.js. Knowing both remains the best position.

## When I would pick something else

- **A content site** (blog, documentation, portfolio, showcase site): Astro, as for this site.
- **A public application built around Server Components**, or a team already trained on Next.js: Next.js.
- **An existing Remix or React Router application**: React Router v8; migrating would not be worth the cost.
- **A purely internal application with no server needs**: React with Vite and TanStack Router alone is often enough.

## In short

I choose TanStack Start because its defaults match the way I build applications: **the URL as typed state**, **explicit server boundaries**, **rendering suited to each page** and **the freedom to host wherever I want**. I trade part of Next.js's ecosystem and built-in features for more predictable code that I can review, evolve and hand to an agent with confidence.

It is not the best framework in absolute terms. It is the one whose trade-offs suit me best for an application, today.

## Further reading

- [TanStack Start 1.0 announcement](https://tanstack.com/blog/tanstack-start-1-0) (TanStack blog, October 2026)
- [TanStack Start documentation](https://tanstack.com/start/latest)
- [InfoQ's coverage of the 1.0 release](https://www.infoq.com/news/2026/12/tanstack-start-v1-stable/) (December 2026)
