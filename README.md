# chrisleed.com

This repository powers `chrisleed.com`, a public artifact library focused on enterprise platform architecture, governed automation, measurable trust systems, and conference-aligned technical writing.

The organizing idea:

> Some systems look like exceptions until they reveal the architecture everyone else needs next.

The site is static-first, fast, and content-led. It supports Chris Leed's public technical profile around Mac, Zero Trust, endpoint trust signals, platform architecture, GitOps, governance, automation, and regulated enterprise environments.

## Commands

```sh
npm install
npm run dev
npm run build
npm run preview
npm run deploy
```

- `npm run dev` starts the local Astro development server.
- `npm run build` creates the production build in `dist/`.
- `npm run preview` previews the built site locally.
- `npm run deploy` deploys the Cloudflare Worker with Wrangler.

## Cloudflare Deployment

The project uses Astro with the Cloudflare adapter and includes `wrangler.toml` for Workers deployment.

Most pages are pre-rendered with `export const prerender = true`, keeping the site static-first while leaving room for future Worker-backed artifact writeups or API endpoints.

For Cloudflare Pages, the project can be adapted by using the same build command and publishing the generated output from `dist/`.

## Content Model

Content lives in Astro collections:

```txt
src/content/sessions/
src/content/artifacts/
```

Each Markdown or MDX entry uses this frontmatter:

```yaml
title: Example Title
summary: Short public summary.
thesis: One-sentence architecture claim.
date: 2026-05-26
tags: ["tag one", "tag two"]
status: working note
slug: example-title
order: 1
framework: ["Intent", "Signal", "Decision", "Action", "Evidence"]
```

The shared framework is:

```txt
Intent -> Signal -> Decision -> Action -> Evidence
```

- Intent: What should be true?
- Signal: How does the system prove its state?
- Decision: What policy, control, or approval consumes the signal?
- Action: What changes based on that decision?
- Evidence: How do we prove the control or workflow worked?

## Current Pages

- Overview
- Sessions
- Artifacts
- About
- Contact

## Public-Safety Rules

- Do not add confidential employer details.
- Do not add private architecture diagrams or internal system names.
- Do not add customer data, employer data, proprietary project data, or secrets.
- Do not imply active job hunting.
- Do not use AI influencer language or exaggerated claims.
- Keep system writeups sanitized and reusable.

## Future Roadmap

- Add real LinkedIn and GitHub URLs.
- Expand the JNUC-style session page with final talk abstract, audience takeaways, and speaker assets.
- Add diagrams for the Intent -> Signal -> Decision -> Action -> Evidence framework.
- Build the Governed AI Workflow Lab artifact with simulated policy checks, approval, audit logs, change records, and rollback.
- Add more sanitized architecture artifacts and technical notes.
