# Hiring landing page

## Current brief — December 22, 2026

Owner of the integrated change: Chris Leed’s website repository, `chrisleeddotcom/chrisleed-com`.

The homepage provides one shareable URL for Chris’s TD openings. Keep it limited to his public profile, official Workday job titles and locations, direct application links, LinkedIn, and an Archive link. Preserve the existing site in the archive.

## Accepted profile

- Name: Chris Leed
- Title: Product Group Technology Lead II
- Team: Data Discovery and Enrichment Services
- Office: Enterprise Data Management Office
- Company: TD
- Bio, supplied by Chris: “Leading strategy and engineering for data discovery and metadata ingestion in TD’s enterprise data catalog”

This title supersedes the earlier draft’s “Director, Software and Platform Engineering.”

## Sources

The current public hiring announcement identifies the two Toronto openings:
https://www.linkedin.com/posts/chrisleed_im-hiring-engineers-for-our-enterprise-data-activity-7541318455367696384-tOar

Verified directly in the live Workday pages on December 22, 2026:

1. **R_1528668 — Software Engineer II – Enterprise Metadata Platforms & Integration**  
   Toronto, Ontario  
   https://td.wd3.myworkdayjobs.com/TD_Bank_Careers/job/Toronto-Ontario/Engineer-II---Enterprise-Metadata-Platforms---Integration_R_1528668
2. **R_1528665 — Software Engineer III – Enterprise Metadata Platforms & Integration**  
   Toronto, Ontario  
   https://td.wd3.myworkdayjobs.com/TD_Bank_Careers/job/Toronto-Ontario/Engineer-III---Enterprise-Metadata-Platforms---Integration_R_1528665-1

Both displayed an Apply button and an end date of January 13, 2027 at verification. That date is a maintenance reference, not a promise of continued availability.

Profile link: https://www.linkedin.com/in/chrisleed

## Implementation decisions

- Retain the existing Astro/Cloudflare stack and deployment target.
- Render the landing page statically with no client-side JavaScript or application form.
- Keep the landing page focused on text: omit the portrait and portrait sharing metadata, per Chris’s December 23, 2026 preference for a more minimal page.
- Keep role maintenance in one JSON file, without speculative integrations or background jobs.
- Preserve all original Markdown bodies and image assets.
- Move the old homepage and every content section under `/archive/`; provide permanent redirects for previous URLs.
- Use current hiring metadata for the homepage and preserve historical metadata within the archive.

## Validation and publication

- Current role titles, locations, requisitions, and direct Workday URLs verified.
- User-supplied profile wording applied.
- Astro template syntax checks passed.
- Original content preservation verified.
- Cloudflare production build passed using the supported local-only `inspectorPort: false` adapter option. The workspace prevents debugger port discovery; the committed adapter remains `cloudflare()` and dependency versions are unchanged.
- All 14 generated HTML pages passed internal-link, asset, and canonical-URL checks. Homepage output contains the exact approved profile, two Workday links, current hiring metadata, and no client scripts.
- Generated deployment output contains 22 permanent redirects covering the 11 former content URLs, with and without trailing slashes. All archive targets exist.
- Sitemap verified: homepage plus 12 archive pages, without legacy URLs.
- Independent source review found no landing-page content, syntax, or accessibility defects. The live homepage and archive were visually checked at a 1348 × 926 desktop viewport. The homepage has no horizontal overflow. A separate phone viewport was not available in the browser tooling.
- Implementation merged through PR #2 into `main` at `a8ba788fa10b9310e70d07e9e8c41e0c98a9d6c6`.
- Cloudflare's existing GitHub connection was disconnected. Chris restored its access; the dashboard now recognizes `chrisleeddotcom/chrisleed-com`, production branch `main`, build command `npm run build`, and deploy command `npx wrangler deploy`.
- Published through Cloudflare Workers Builds to the existing `chrisleed-com` Worker and `https://chrisleed.com/` on December 22, 2026 at 11:53:56 p.m. CST (December 23, 05:53:56 UTC).
- Initial publication evidence: source commit `2d5f97927ea4eea3be54425ddba91cb4bc4ba000`, build `7f4b660e-8436-4f94-a134-4a8c27dd328d`, Worker version `c352bac9-b289-47b1-9de7-0094290a7f76`.
- Live verification completed by December 22, 2026 at 11:56 p.m. CST: approved profile, both Workday buttons and requisitions, Archive navigation, original images, and archive styling. `/about`, `/artifacts/device-trust-as-a-measurable-signal`, and `/sessions/from-exception-to-zero-trust-foundation-with-mac-first/` resolved to the corresponding `/archive/` pages.
- The deployed homepage includes Cloudflare's injected analytics beacon; the generated application contains no client-side JavaScript or candidate form.

## Maintenance

- Add, update, or remove openings in `src/data/hiring.json` using official Workday postings. The page does not automatically detect closed requisitions.
- The production build reported 25 dependency audit findings in the existing lockfile (1 low, 2 moderate, 20 high, 2 critical). Dependency versions were not changed by this release; remediation remains a separate maintenance item.

The archive preserves the previous site from commit `3a2e73dcc11c03c1917f42ff328d5362f8c94286`. The older profile-only PR #1 remains separate; this request replaces its homepage direction without modifying that draft branch.
