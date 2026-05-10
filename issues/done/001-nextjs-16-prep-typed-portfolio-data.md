---
title: Next.js 16 Prep and Typed Portfolio Data
labels:
  - ready-for-agent
  - AFK
---

## What to build

Prepare the portfolio app for implementation on the installed Next.js 16 version and establish the local typed portfolio content model that all sections will render from. Read the relevant local Next.js documentation before changing app code. The first version remains a static single-page App Router app with no database, no API routes, no contact form, and no runtime schema validation.

Portfolio data should support the required content areas: navigation, hero, projects, skills, experience, education, about, and contact. Project data must support title, subtitle, description, category, featured state, highlights, stack, optional live URL, optional GitHub URL, optional metrics, and optional image metadata. Project categories should be stored for future filtering, but no filters or tabs should be built in version 1.

Strict content guardrails apply across this issue and all dependent issues: do not mention visa subclass, PR goals, salary targets, failed units, lack of OpenReels users, inability to market OpenReels, sponsorship, OpenReels userbase, market traction, revenue, or scale claims. Do not invent or exaggerate metrics.

## Acceptance criteria

- [ ] The relevant local Next.js 16 docs have been read before implementation choices are made.
- [ ] The app remains a single-page static App Router portfolio with no database, API routes, server actions, CMS, or contact form.
- [ ] Typed local data exists for all planned page sections and can be imported by UI components.
- [ ] Project data supports featured projects, categories, optional live and GitHub URLs, optional metrics, and optional image metadata.
- [ ] OpenReels is represented as the initial featured project with `https://openreels.app` and `https://github.com/MudabbirulSaad/xmms`.
- [ ] The strict content guardrails are captured near the portfolio data so later component slices can preserve them.

## Blocked by

None - can start immediately
