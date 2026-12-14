---
title: 'Designing a monitoring tool: the questions to ask'
description: 'HTTP checks, false positives, alerting and time-series storage: the design choices behind a tool that watches websites and APIs.'
date: 2026-12-14
---

A monitoring tool looks trivial: query a URL at regular intervals, and warn someone when it stops responding. In reality, every step hides choices that decide whether the tool will be useful or end up ignored. Here are the ones I ran into while working on a personal project of this kind.

<!-- TO COMPLETE: a few words about PulseKit, its current state and what led you to design it. -->

## What are you really checking?

An HTTP 200 does not mean the service works. An error page can very well return 200. A useful check verifies several things:

- the expected **status code**;
- expected **content** in the response (a keyword, a JSON field);
- the **response time**, with a threshold above which the service counts as degraded;
- the **TLS certificate's validity** and expiry date, best watched weeks in advance.

## Avoid false positives

One unjustified alert at 3 a.m., and people start ignoring alerts. A few simple rules reduce the noise:

- **Confirm before alerting**: a single failure may come from a passing network glitch. Retry the check, ideally from another location.
- **Check from several regions**: if only one probe fails, the problem may be the probe, not the site.
- **Tell "down" from "slow"**: they are not the same emergency.

## Scheduling thousands of checks

With one check per minute per site, the number of requests climbs fast. A naive scheduler that fires everything at second zero creates pointless spikes. It is better to spread checks over the interval, for example by offsetting each one based on a hash of its identifier.

An async runtime is a real asset here: in Rust with Tokio, as in Node.js, thousands of pending requests cost almost nothing, since they spend most of their time waiting on the network.

## Storing measurements

Each check produces a timestamped point: status, latency, region. That is a typical **time series**. Two families of options:

- a dedicated database such as **InfluxDB**, designed for this kind of data, with built-in aggregation and retention;
- **PostgreSQL**, possibly with the TimescaleDB extension, if you prefer a single database for everything.

Either way, think about **retention** from the start: keep raw measurements for a few days, then hourly or daily aggregates (averages, percentiles) over the long term.

## Alert intelligently

An alert should say what is wrong, since when, and where to look. It should also announce recovery. Channels vary between teams: email, SMS, chat, webhook. A generic webhook lets you plug in everything else.

A public status page completes the setup: it keeps users informed without them having to contact support.

## Monitor the monitor

One last trap: if the monitoring tool goes down, nobody gets warned. A heartbeat sent to an independent external service lets you detect that silence.

## In short

The technical part, making an HTTP request, is the easiest. A monitoring tool's value lies in the quality of its alerts: few, reliable and actionable.
