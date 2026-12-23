# chrisleed.com

Chris Leed’s personal site. The homepage is a small directory of current TD hiring links; earlier writing, sessions, and profile content live under `/archive/`.

## Maintain the hiring page

Edit `src/data/hiring.json`.

- Keep the profile wording aligned with Chris’s approved public profile.
- Copy each job’s exact title, location, requisition ID, and direct URL from its live TD Workday posting.
- Confirm the posting is still accepting applications and update `verifiedOn`.
- Remove a job when it closes. The list is maintained manually; it does not scrape Workday or automatically check availability.
- Add a new location only when its official posting is live.
- Keep job descriptions, accountabilities, requirements, compensation, and the application process on Workday. This page contains only the title, location, and link.
- Applications go directly to TD Workday. The site collects no candidate information.

The homepage is pre-rendered, works without JavaScript, and uses the existing portrait and system fonts. A build-time check rejects duplicate requisitions and job links outside TD’s official Workday job path.

## Development and deployment

```sh
npm ci
npm run dev
npm run build
npm run preview
npm run deploy
```

The existing Astro and Cloudflare Workers deployment configuration is retained. `npm run build` produces `dist/`; `npm run deploy` uses Wrangler and requires access to the existing Cloudflare account. A GitHub commit alone is not evidence of a completed deployment.

## Archive

The original homepage is preserved at `/archive/`, with its earlier context labeled as archived. The archive also contains:

- `/archive/about/` and `/archive/contact/`
- `/archive/artifacts/` and all six article pages
- `/archive/sessions/` and the session detail page

The original Markdown bodies and image assets are preserved. Legacy URLs redirect permanently to their archive destinations. Shared archive components and styles remain separate from the hiring layout.

Archived content remains in the existing Astro collections:

```text
src/content/artifacts/
src/content/sessions/
```

## Content boundaries

- Do not add confidential employer details, internal architecture, private system names, employer or customer data, proprietary project information, or secrets.
- Keep hiring content tied to the official live Workday postings.
- Do not imply this personal site is an official TD recruiting system.
- Do not imply active job hunting.
- Avoid exaggerated claims; keep archived technical writing public and reusable.

Accepted decisions, sources, and validation are recorded in `docs/hiring-page.md`.
