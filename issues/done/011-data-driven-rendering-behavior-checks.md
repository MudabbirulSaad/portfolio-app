---
title: Data-Driven Rendering and Behavior Checks
labels:
  - ready-for-agent
  - AFK
---

## What to build

Add lightweight checks for the most important external behavior and data-driven rendering outcomes. Prefer tests or checks that validate visible content, links, section targets, optional rendering behavior, and content contract behavior rather than component internals.

Focus on the typed portfolio data contract, featured project rendering, optional links/metrics/images, navigation targets, contact links, and theme toggle labeling. If a full component testing stack is too heavy for the current repo, keep the verification approach lightweight and clearly documented.

Strict content guardrails apply: do not mention visa subclass, PR goals, salary targets, failed units, lack of OpenReels users, inability to market OpenReels, sponsorship, OpenReels userbase, market traction, revenue, or scale claims. Do not invent or exaggerate metrics.

## Acceptance criteria

- [x] Checks cover the typed portfolio data contract and required section data.
- [x] Checks verify featured project rendering and optional project fields for links, metrics, and images.
- [x] Checks verify navigation links target the expected page sections.
- [x] Checks verify email, GitHub, and LinkedIn contact links are present and correctly formed.
- [x] Checks verify theme toggle labeling is accessible.
- [x] The verification approach is lightweight and does not introduce database, API, CMS, or unrelated infrastructure.

## Blocked by

- 003-hero-section.md
- 004-selected-projects-openreels-featured-project.md
- 005-skills-section.md
- 006-experience-openreels-applied-ai-coursework.md
- 007-education-section.md
- 008-about-section.md
- 009-contact-section.md
