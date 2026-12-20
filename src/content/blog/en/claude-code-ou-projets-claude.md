---
title: 'Do we still need Claude Code with the new Claude projects?'
description: 'Coordinator, parallel threads, shared memory: what the new Claude projects change, what they load and what they skip, what they cost, and when Claude Code on its own is still the better choice.'
date: 2026-12-20
---

Anthropic has deeply redesigned Claude projects. A project is no longer a folder grouping conversations and reference files: it is a single conversation with a **coordinator**, which splits the work into **threads** and runs them in parallel in the cloud. Announced in September 2026 for some subscribers, the new version has been in public beta since December on the Pro, Max, Ultra, Team and Enterprise plans.

One question keeps coming up among developers: if you can hand a whole goal to a project from a browser or a phone, do you still need Claude Code in your terminal? To answer it, you need to look closely at what these projects really are, what they can do, and what they don't.

## A reminder: the faces of Claude Code

Claude Code is Anthropic's coding agent. It reads a repository, edits files, runs commands and opens pull requests. It now comes in several forms:

- **locally**, in the terminal or the IDE: the agent works directly on your machine, with your tools, your configuration and your access;
- **in the desktop app**, which offers the same with a graphical interface;
- **in the cloud** (web sessions, at claude.ai/code): each session runs in an isolated container, clones the repository from GitHub and keeps working when you close the tab.

The new projects join this list. They are not a competing product: they are a way of **orchestrating** several Claude Code sessions.

## How a new project works

### A coordinator and threads

You write in a single conversation, the project's. Claude acts as coordinator there: it answers quick questions itself and turns larger work into threads. Each thread:

- is a **full Claude Code session**, with its own context window;
- works on **its own branch**, in its own copy of the repository;
- opens a **pull request** when the work calls for one, then watches it: it pushes fixes when CI fails and answers review comments;
- reports back to the coordinator when it is done or stuck.

The coordinator only sees what threads report, not every step they take. You can still open a thread to follow it in detail, write to it directly or stop it.

### Context set once

This is probably the most important change. Three layers of context reach every new thread automatically:

- the **project instructions** (up to 16,000 characters): a standing brief, with the starting branch, how to check the work and what needs your go-ahead;
- the **project memory**: notes Claude writes itself as decisions are made ("never mention this client", "the build must pass before every commit") and that later threads read when they start;
- the **`CLAUDE.md`** of each repository, as in any Claude Code session.

On top of that come the files, folders and Google Drive folders added to the project, and the connectors on your claude.ai account.

### A dashboard

The *Overview* pane sorts threads by state: ready for review, waiting on you, working, landing, idle, resolved. One tab gathers the files produced, another the **scheduled tasks** created from the project (a weekly report, a daily check). In the desktop app, notifications flag a blocked thread or a pending question.

### Threads that can also run on your machine

By default, threads run in the cloud. For a task that needs a local database, an emulator or an API behind a VPN, you can ask the coordinator to run that thread **on your computer**, through Remote Control. That thread then uses the machine's tools, MCP servers and Claude Code configuration, but it only runs while the computer stays awake and connected.

## A project is built on Claude Code

This is the most commonly misunderstood point: a project **does not replace** Claude Code, it is **built on it**. Each thread is a Claude Code session; the project adds a coordinator that starts those sessions for you, gives them the same context and tracks their progress.

Anthropic's documentation places projects among the other ways to parallelise work:

| Feature | Who starts the sessions | Scope |
| --- | --- | --- |
| Subagents | The session itself | A side task, within one session |
| Agent teams | One terminal session | A single task, several teammates |
| Worktrees and agent view | You | Several local sessions side by side |
| Cloud sessions | You | One task per session |
| Project | The coordinator | A lasting goal, many tasks |

So the real question is not "Claude Code or projects", but: **do you want to drive a session yourself, or delegate the orchestration of several sessions to a coordinator?**

## What a cloud thread loads, and what it skips

This is the technical point that weighs most in the choice. A cloud thread picks up **nothing** from the Claude Code setup on your machine. On the repository side:

| Repository item | Loaded in a cloud thread? |
| --- | --- |
| `CLAUDE.md`, `.claude/CLAUDE.md`, `.claude/rules/` | Yes, at start |
| Skills, agents and commands under `.claude/` | Yes, in general |
| MCP servers declared in `.mcp.json` | No: use claude.ai connectors instead |
| Hooks in `.claude/settings.json` | No |
| Permission rules in `.claude/settings.json` | No: the thread relies on auto mode and your approvals |
| `env` variables in `.claude/settings.json` | No: they come from the project's cloud environment |

In practice, if your workflow relies on a hook that formats code after each edit, a rule that forbids certain commands or an internal MCP server, it will not apply in the cloud. You either reproduce it another way (connector, cloud environment, instructions) or run the thread locally.

Another constraint: for code, projects work with **GitHub (github.com)** and the Claude GitHub App installed on the repository. GitLab, Bitbucket and GitHub Enterprise Server are not supported.

## When a project is the right tool

The documentation describes four typical situations:

1. **One goal across several repositories**: rolling out a new lint configuration to every service. The coordinator starts one thread per repository, each with its own pull request.
2. **An area you keep feeding**: the bugs, stack traces and review requests for one service, pasted into the conversation as they arrive. A pitfall saved to memory after one fix benefits the next ones.
3. **A build bigger than one session**: building what a spec describes, moving an app off a deprecated ORM. The work splits into threads, and decisions made early on reach threads started later.
4. **Work that is not code**: a folder of contracts or a support-ticket export you keep coming back to with new questions.

Add to that a very concrete use: **asynchronous work**. You send several requests from your phone, close the app, and later find pull requests ready for review. This site, for instance, was built over several days that way: content, domain name, SEO, interface overhaul, each in its own thread.

## When Claude Code on its own is still better

The documentation is just as clear about when a project is not the right choice.

**A task that fits in one sitting.** "Fix the flaky test" does not need a coordinator. One session, local or cloud, is enough and costs less.

**Work where every task needs your machine.** Local database, emulator, corporate network: if that is true of every task, a local session (or several, tracked with agent view) is a better fit. A project's local threads are designed for the exception, not the rule.

**The tight loop and fine control.** Locally, you see every command, correct the course immediately and test in your own environment, with your own hooks and permissions. For exploring a bug or prototyping, that closeness is still irreplaceable.

**A recurring task with no conversation around it.** "Post a dependency report every Monday" is a plain scheduled task, no project needed.

**Environments excluded from the beta.** Organisations with a HIPAA-ready configuration, zero data retention, customer-managed encryption keys or access through a third-party provider such as Amazon Bedrock cannot use the new projects during the beta. Claude Code remains their only option.

## Cost: the forgotten criterion

Subscription prices do not change, but a project uses your plan much faster than a single session. Anthropic says it plainly: you reach your limits sooner with a project, especially on the Pro plan. Three things draw on it:

- **running threads**: each is a full session, and several run at once;
- **the coordinator**, which uses its own tokens to read reports and decide what comes next;
- **threads watching a pull request**, which wake up on every CI failure or comment.

By default, a thread stopped by a limit resumes on its own when the limit resets, which pushes its usage into the next window. To stay in control:

- check the **Usage** tab in the project settings, which breaks down tokens by thread;
- ask the coordinator to run fewer threads at once and to answer small questions itself;
- pick a lighter model or a lower effort level for threads that don't need more;
- start a fresh thread rather than reviving one that has been idle for a long time, which would re-read its whole conversation;
- turn off automatic resumption if needed.

## Getting started with a project

A few practices avoid disappointment:

- **Write precise project instructions**: starting branch, verification command, pull request naming, what needs your go-ahead.
- **Start small**: send one real but limited task, then open the thread to see how it worked before launching ten.
- **Give a clear finish line**: a vague goal makes threads wander, exactly as with a single agent.
- **Maintain the memory**: a decision noted two weeks ago may no longer hold. The files can be read and corrected in the project settings.
- **Answer approvals in the thread**: a permission prompt shows in the thread concerned. Saying "go ahead" in the project conversation does not unblock it.
- **Plan for review time**: more parallel threads means more pull requests to review. The bottleneck moves to the developer; it does not disappear.

## In short: how to choose

| Situation | Recommended tool |
| --- | --- |
| A lasting goal that keeps producing tasks | Project |
| Several independent tasks to start at once | Project |
| The same change across several GitHub repositories | Project |
| Following the work from your phone, asynchronously | Project |
| A short task you want to follow closely | Claude Code session (local or cloud) |
| Exploration, prototyping, interactive debugging | Local Claude Code |
| Every task needs the local machine | Local Claude Code |
| A workflow relying on local hooks, permissions or MCP | Local Claude Code |
| A repository outside github.com | Local Claude Code |
| A recurring task with no conversation | A scheduled task on its own |

## Conclusion

The new Claude projects do not make Claude Code obsolete: they industrialise it. They excel at following a goal over time, sharing context across sessions, working in parallel and picking things up from anywhere. Claude Code remains the tool for the tight loop, for the developer's machine and its configuration, and it is still the engine of every thread in a project.

Most developers will therefore use both. And the rule that applied to a single agent still applies to ten agents in parallel: nothing is merged without being reviewed and understood.

To go further, the [official projects documentation](https://code.claude.com/docs/en/claude-projects) details setup, limits and usage. One way of working with a coding agent is described in [an earlier post](/en/blog/coder-avec-claude-code/).
