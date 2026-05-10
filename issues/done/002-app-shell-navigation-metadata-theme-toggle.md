---
title: App Shell, Navigation, Metadata, and Theme Toggle
labels:
  - ready-for-agent
  - AFK
---

## What to build

Build the single-page app shell that frames the portfolio: semantic page structure, top navigation, professional metadata, smooth in-page navigation, and accessible light/dark theme support. Use `next-themes` for system-preference default and manual override, and use `lucide-react` for icons where controls or links need icons.

The top navigation should target Projects, Skills, Experience, Education, and Contact. Metadata should position the page as Mudabbirul Saad's software developer portfolio with hands-on AI/ML experience. Keep motion restrained to smooth scrolling, hover/focus states, and theme transitions only.

Strict content guardrails apply: do not mention visa subclass, PR goals, salary targets, failed units, lack of OpenReels users, inability to market OpenReels, sponsorship, OpenReels userbase, market traction, revenue, or scale claims. Do not invent or exaggerate metrics.

## Acceptance criteria

- [ ] The app shell uses semantic landmarks and section targets suitable for a single-page portfolio.
- [ ] Header navigation links point to Projects, Skills, Experience, Education, and Contact sections.
- [ ] The page has accurate title and description metadata for a software developer with hands-on AI/ML experience.
- [ ] Theme behavior follows system preference by default and provides an accessible manual light/dark toggle.
- [ ] Theme logic is isolated from unrelated section components.
- [ ] Dependencies required for theme handling and icons are added without introducing unnecessary app complexity.

## Blocked by

- 001-nextjs-16-prep-typed-portfolio-data.md
