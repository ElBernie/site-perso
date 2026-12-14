---
title: 'Developing with Claude Code: my approach'
description: 'Context, task breakdown, review: how to work effectively with a coding agent such as Claude Code, and what is best kept for yourself.'
date: 2026-12-14
---

Coding agents no longer just complete a line: they read a repository, edit several files, run the tests and open a pull request. I use Claude Code, among other things to build this site. Here is the approach I have settled on, and the limits I set myself.

<!-- TO COMPLETE: how long you have been using it, and on which kinds of projects. -->

## Give context, once and for all

An agent only knows what it can read about your project. Claude Code automatically loads a `CLAUDE.md` file at the root of the repository: that is the place to describe the stack, the useful commands (build, tests, lint), the conventions and the known pitfalls.

```markdown
# Project
- Astro, Markdown content in src/content/
- Build: npm run build (must pass before any commit)
- Visible text in French, formal tone
```

A few precise lines beat a long document. If the agent keeps repeating a mistake, a rule is often missing from that file.

## Break it down, then ask for a plan

A vague request gives a vague result. I split work into tasks I could review myself in a few minutes: a component, an endpoint, a migration. For a larger task, I first ask for a plan, which I correct before any code changes. Fixing a plan costs far less than fixing an implementation.

## Let the agent check its own work

An agent is much more reliable when it can see the result for itself: run the tests, compile, run the linter, open the page in a browser. A project with a good verification command, fast and unambiguous, gets much more out of an agent. Writing tests before asking for the implementation is an excellent way to frame the task.

## Review it as you would a colleague's

Everything the agent produces goes through a pull request I review. I look in particular for:

- **off-topic changes** slipped in along the way;
- **weakened tests** made to pass, instead of fixed code;
- **dependencies** added without need;
- **invented APIs** or the wrong library version.

If I don't understand a change, it doesn't get merged. That is the most important rule.

## What I happily delegate

- repetitive code: forms, mappings, types generated from a schema;
- mechanical migrations, such as moving to a new library version;
- exploring an unfamiliar codebase ("where is this case handled?");
- first drafts of tests and documentation.

## What I keep for myself

- architecture and data model choices;
- anything security-related: authentication, permissions, secrets;
- the final decision to ship to production.

## In short

A coding agent is neither magic nor inherently dangerous: it amplifies the quality of the frame you give it. A well-documented, testable project split into small tasks gets the best out of it. And responsibility for the code stays with the developer who merges it.
