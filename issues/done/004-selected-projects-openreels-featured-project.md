---
title: Selected Projects and OpenReels Featured Project
labels:
  - ready-for-agent
  - AFK
---

## What to build

Build the complete Selected Projects section and reusable project card presentation, with OpenReels as the featured project. This slice owns both the OpenReels project data and the project-section architecture so the project evidence is implemented as one coherent vertical slice.

OpenReels should be presented as:

OpenReels  
Full-stack microservice video platform  
Production-deployed short-video platform built with Next.js, TypeScript, Express microservices, PostgreSQL, Redis, RabbitMQ, Socket.IO, AWS S3/Rekognition, and Nginx reverse proxy infrastructure.

The project should expose the live URL and GitHub URL, clearly list the stack, and communicate service boundaries for user, media, social, notification, moderation, analytics, and admin domains. It should support optional image metadata without requiring screenshots in version 1.

Strict content guardrails apply: do not mention visa subclass, PR goals, salary targets, failed units, lack of OpenReels users, inability to market OpenReels, sponsorship, OpenReels userbase, market traction, revenue, or scale claims. Do not invent or exaggerate metrics.

## Acceptance criteria

- [x] The Selected Projects section is rendered from typed project data.
- [x] OpenReels appears as the featured project and uses the agreed title, subtitle, description, live URL, and GitHub URL.
- [x] OpenReels stack includes Next.js, TypeScript, Express microservices, PostgreSQL, Redis, RabbitMQ, Socket.IO, AWS S3/Rekognition, and Nginx reverse proxy infrastructure.
- [x] OpenReels architecture highlights include user, media, social, notification, moderation, analytics, and admin service boundaries.
- [x] Optional project images, metrics, and links render only when present and do not break when absent.
- [x] No project filters or search UI are added in version 1.
- [x] The section avoids all traction, revenue, scale, and user-count claims.

## Blocked by

- 001-nextjs-16-prep-typed-portfolio-data.md
- 002-app-shell-navigation-metadata-theme-toggle.md
