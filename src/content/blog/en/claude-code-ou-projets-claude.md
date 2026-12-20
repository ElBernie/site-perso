---
title: 'Do we still need Claude Code with the new Claude projects?'
description: 'Claude projects now hand a whole goal to a coordinator that runs sessions in parallel. Does that mean leaving Claude Code in the terminal behind? My take after building this site with both.'
date: 2026-12-20
---

Anthropic redesigned Claude projects this autumn. A project is no longer just a folder of conversations and reference files: it is a single conversation with a coordinator, which splits the work into threads and runs them in parallel in the cloud. The beta has been open since December on the Pro, Max, Ultra, Team and Enterprise plans.

One question comes up quickly: if you can hand a whole goal to a project from your browser or your phone, do you still need Claude Code in the terminal? I have built and evolved this site with both. My short answer: yes, but not for the same things.

## What changed

In the new version, you describe a goal ("add an RSS feed", "fix the mobile layout") in the project conversation. The coordinator answers quick questions itself and turns longer work into threads. Each thread:

- is a **Claude Code session in the cloud**, with its own copy of the repository and its own branch;
- starts with the **project instructions** and a **shared memory**, which Claude adds to as decisions are made;
- runs the tests, opens a **pull request**, then reports back to the coordinator;
- keeps running once your computer is closed.

An overview panel groups the threads that are running, those waiting for an answer and those ready for review. You can also schedule recurring tasks from the project.

## Not a replacement, a layer on top

The most important point is often misunderstood: a project does not replace Claude Code, it is **built on it**. Each thread is a Claude Code session; the coordinator only organises several sessions and passes context to them. The `CLAUDE.md` of each repository is loaded when each thread starts.

So the real question is not "Claude Code or projects", but "one session I drive myself, on my machine, or several cloud sessions driven by a coordinator".

## Where projects are clearly better

**Continuity.** On this site, the work spread over several days: skeleton, content, domain name, SEO, interface overhaul. With a plain session, every restart began by explaining the context again. With a project, preferences (sober tone, formal register, content never to mention) are written once to memory, and every new thread applies them.

**Parallelism.** Several independent requests go out at once, each on its own branch, each with its own pull request. I then review the results one by one.

**Working remotely.** You can start a task from your phone, close the app and come back later to a pull request ready for review. For a personal site you move forward in the evenings, that is a real comfort.

**Tasks that are not code.** A thread can write an article, analyse an export or produce a document without touching a repository.

## Where local Claude Code keeps the edge

**Anything that needs your machine.** A local database, an emulator, an API behind a VPN, a tool installed only on your computer: cloud threads cannot reach them. A thread can run on your computer through Remote Control, but if *every* task needs it, the documentation itself recommends a local session.

**Your configuration.** A cloud thread loads the repository's `CLAUDE.md`, skills and commands, but not the MCP servers declared in `.mcp.json`, nor the hooks, permission rules or environment variables in `.claude/settings.json`. If your workflow relies on a hook that formats code or blocks certain commands, it will not run in the cloud.

**The tight loop.** For a task that fits in one sitting (fixing a flaky test, renaming a module, exploring a bug), an interactive session is still more direct. You see every step, correct the course immediately and test in your own environment. A project only passes the threads' reports to the coordinator, not every step.

**Cost.** Each thread is a full session, the coordinator uses its own tokens, and a thread watching a pull request wakes up on every CI failure or comment. Anthropic's documentation says it plainly: you reach your usage limits sooner with a project than with a single session, especially on the Pro plan.

## Pitfalls I ran into

- **A vague goal makes threads wander.** As with a single agent, a request needs a clear finish line.
- **Memory can go stale.** A decision noted two weeks ago may no longer hold. It needs reading and correcting from time to time.
- **Review does not go away.** More parallel threads means more pull requests to review. The bottleneck moves to the developer; it does not disappear.

## How I split the work

| Situation | What I use |
| --- | --- |
| A goal that spans several days and keeps producing tasks | Project |
| Several independent tasks to start at once | Project |
| A short task I want to follow closely | Local Claude Code (or a single cloud session) |
| Needs a local database, a VPN or my hooks | Local Claude Code |
| A recurring task with no conversation around it | A scheduled task on its own |

## In short

The new Claude projects do not make Claude Code obsolete: they industrialise it. They excel at following a goal over time, running work in parallel and picking it up from anywhere. Local Claude Code remains the tool for the tight loop, for the developer's machine and its configuration. So I use both, and the rule that applied to a single agent still applies: nothing is merged without being reviewed and understood.

To go further, the [official projects documentation](https://code.claude.com/docs/en/claude-projects) details what threads load, their limits and usage. My approach to working with a coding agent is described in [an earlier post](/en/blog/coder-avec-claude-code/).
