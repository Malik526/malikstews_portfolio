# CHANGELOG

## [2026-12-12] — Free Resources: Apps Script URL Configuration Check

### Summary
Ruled out an outdated Apps Script URL as the cause of the `claude-video-editor` "Unknown resource." failures. The frontend, local env, Netlify build config and live production bundle all use the intended deployment (`AKfycbyWIe2B…E-og/exec`). That deployment itself is serving a `Code.gs` version without `claude-video-editor`, so the fix is still to publish a new version of that existing deployment. No files other than this changelog changed.

### Verification
- `.env`, `netlify.toml` (`[build.environment]`), the local `dist` build and the live `https://malikstewart.com/assets/index-*.js` bundle each contain exactly one Apps Script URL, the intended one. Both resource pages go through `claimResource.ts`, the only caller, so they share it.
- `claude-video-editor` matches across `resources.ts`, `VideoEditorGuidePage.tsx` (`ResourceForm` sends `resource.id`) and `Code.gs`.
- The intended URL still returns `{"ok":false,"error":"Unknown resource."}` for `claude-video-editor`, the same as for an invalid id. These requests are rejected before any Sheet write.
- `npm run build` passes.

## [2026-12-12] — Free Resources: Video Editor Claim Failure Diagnosis

### Summary
Claims for `claude-video-editor` failed with `CLAIM FAILURE: Unknown resource.` because the live Apps Script deployment is stale, not because the code is wrong. The frontend sends `{name, email, resourceId: "claude-video-editor"}`, which matches `resources.ts` and the repo's `Code.gs`. The deployed Web App still runs a version whose `RESOURCES` map has no `claude-video-editor`, so it rejects the claim before touching the Sheet. The fix is the `Code.gs` redeploy the entry below already called for. No application code or Sheet schema changed.

### Changes
- `free-stuff/google-apps-script/README.md`: added that saving without **New version** leaves `/exec` on the old code, and an "Unknown resource." troubleshooting section that says to redeploy rather than loosen validation.

### Verification
- Live endpoint, using requests that cannot write a row: a bogus `resourceId` and `claude-video-editor` both return `{"ok":false,"error":"Unknown resource."}`, which confirms the deployed `RESOURCES` map is missing the new id.
- Repo `Code.gs` run against a mock Sheet: a new subscriber is created with one row and matching Created At / Last Downloaded At; an existing subscriber claiming another resource gets it appended to `Resources` with Created At unchanged; re-claiming the same resource only refreshes Last Downloaded At; an unknown id or a wrong field name (`slug`) is rejected without a write; an internal Sheet failure returns `ok:false`.
- `claimResource.ts` against mocked responses: payload keys are `name`, `email`, `resourceId`; an `{ok:false}` rejection is returned once without retry; HTTP errors, network errors and unparseable bodies are retried once and then thrown. `ResourceForm` shows success only on `ok:true`.
- Not yet verified: a live successful `claude-video-editor` claim, which needs the redeploy.

## [2026-12-12] — Free Resource: Claude Code Video Editor Guide

### Summary
New lead-capture page at `/free-stuff/claude-video-editor` for the "Turn Claude Code into your video editor" PDF guide. It uses the existing name + email → Google Apps Script → Google Sheet flow; after a confirmed claim the success state opens the PDF in a new tab. The guide also appears as a second card in the `/free-stuff` library. The AI Engineering Harness page looks and behaves the same; its form and hero now run on shared components.

### Changes
- `src/components/sections/ResourceForm.tsx` and `ResourceHero.tsx`: shared lead-capture form and intro, extracted from the AI Harness versions without behavior changes (validation, retry-safe claim, in-flight duplicate guard, focus on success, CTA only after `ok: true`). `AiHarnessForm.tsx` and `AiHarnessHero.tsx` now wrap them with the harness copy.
- `src/components/ui/Button.tsx`: optional `newTab` prop to open a same-site link (the PDF) in a new tab.
- `src/lib/videoEditorContent.ts`, `src/pages/VideoEditorGuidePage.tsx`, the `/free-stuff/claude-video-editor` route in `src/App.tsx`, and a `claude-video-editor` entry in `src/lib/resources.ts` (`accessUrl` `/downloads/claude-code-video-editor.pdf`).
- `public/downloads/claude-code-video-editor.pdf`: the 5-page guide, built in the video-studio repo.
- `free-stuff/google-apps-script/Code.gs`: `claude-video-editor` added to `RESOURCES`. **The Apps Script must be redeployed** (paste `Code.gs`, Manage deployments → New version) before the live form accepts this resource; until then claims for it are rejected as "Unknown resource". The `ai-harness` entry is unchanged.
- `AGENTS.md`, `free-stuff/google-apps-script/README.md`, `resources.ts` comments: documented the shared components and that a document written for this site is delivered from `public/downloads/` (software stays on GitHub).

### Verification
- `npm run build` (tsc for app and node configs, then vite build) passes; the PDF ships at `dist/downloads/claude-code-video-editor.pdf`. The repo has no lint or test scripts.
- Browser run of a build whose `VITE_APPS_SCRIPT_URL` pointed at a local mock of `Code.gs`, so no test leads reached the production Sheet: an empty submit shows "Enter your name." and sends nothing; a valid claim sends `name`/`email`/`resourceId: "claude-video-editor"`, then shows "You're in." with focus on it and an "Open the PDF guide" link to `/downloads/claude-code-video-editor.pdf` (new tab, `noopener`); the PDF is served (200, `application/pdf`, a valid PDF). The AI Harness page is unchanged: the same email gets "You're already on the list.", both notes, and the GitHub link in a new tab. `/free-stuff` lists both resources. No horizontal overflow at 375 px.
- Not verified: a live claim against the production Apps Script, which needs the `Code.gs` redeploy first.

## [2026-10-29] — Content Update: Experience Order and GTM Section Removal

### Summary
Follow-up content change to the main portfolio. Experience is reordered, two end dates are updated, and the outdated Customer & GTM Experience section is removed. The hero is unchanged and still leads with Full-Stack Engineer. No components were redesigned.

### Changes
- `src/lib/content.ts`: reordered experience to Direct Clean Solutions, FirstMove, MoreClientsCo, then Chef Gerry Catering and the Hospitality Officer entry in their existing order. Changed the Chef Gerry Catering end date to `SEP 2026`; MoreClientsCo already showed `MAY 2026 - SEP 2026`. Removed the now-unused `coldCalling` content export.
- `src/pages/PortfolioPage.tsx` and `src/components/sections/index.ts`: removed the Customer & GTM Experience section from the page and the barrel export. Deleted `src/components/sections/ColdCalling.tsx`. No navigation link pointed to the section (`#sales-outreach`), so the nav is unchanged.
- `SITE_CONTENT.md`: updated the homepage order and experience list, and recorded the removed section.

### Verification
- `npm run build` passes. The repo has no lint or test scripts.
- Rendered the build in headless Chromium: experience order and dates match, and the Customer & GTM Experience section no longer appears.

---

## [2026-10-29] — Content Update: Experience and Engineering Projects

### Summary
Content-only update to the main portfolio. No components, styles, or layout changed.

### Changes
- `src/lib/content.ts`: MoreClientsCo end date changed to `SEP 2026`. Added Direct Clean Solutions (Business Development Representative, `SEP 2026 - PRESENT`, commercial janitorial services) after the two engineering roles, keeping technical experience above sales/GTM content. Its October 2026 metrics are 581 outbound calls, a 15.15% connection rate, and 21 prospective leads (leads for nurturing, not booked meetings or qualified opportunities). FirstMove and other entries are unchanged.
- `src/data/featuredProjects.ts`: rewrote the AI Agent Development Harness Problem/Solution/Tech/Outcome and visual panel to match the current `ai-engineering-harness` repository (shared policies for Claude Code and Codex, runtime guards, Autobuild with an independent reviewer, isolated worktrees, sandboxed validation). Both providers are live-verified there. Added W2 Pipeline (W-2 OCR extraction, 16-rule validation, mandatory human review, JSON/CSV export) after it, using the same text-only visual panel and a link to its public GitHub repository. Its metrics come from that repo's documented 600-document synthetic benchmark.
- `SITE_CONTENT.md`: updated the featured project and experience lists.

### Verification
- `npm run build` passes. The repo has no lint or test scripts.
- Served the build with `vite preview` and rendered it in headless Chromium. The new experience entry, dates, metrics, and both project panels appear in the existing layout at 1280 px.

---

## [2026-10-12] — AI Engineering Harness: Deliver via GitHub Instead of ZIP

### Summary
The `/free-stuff/ai-harness` funnel no longer serves the old v1 Markdown ZIP. Lead capture (name + email → Google Apps Script → Google Sheet) is unchanged; after a confirmed claim, the success state now links to the canonical AI Engineering Harness repository (https://github.com/Malik526/ai-engineering-harness) and notes that Autobuild is included but optional. Project rule going forward: the site owns the conversion, GitHub owns distribution, and the site does not host a packaged copy of the harness.

### Changes
- `src/lib/resources.ts`: replaced `downloadPath`/`downloadFilename` with `accessUrl`; added `AI_HARNESS_REPO_URL`; renamed the resource to "AI Engineering Harness" and rewrote its library-card description.
- `src/lib/aiHarnessContent.ts`: rewrote page metadata, hero copy, "Includes" list, and form/success copy for the repository-based harness, including a short note on the move from Markdown instructions to the rebuilt system. Removed ZIP/download wording.
- `src/components/sections/AiHarnessForm.tsx`: removed `triggerDownload` and the "Download again" button. The success state (shown only after Apps Script returns `ok: true`) now renders the GitHub CTA (new tab, `noopener`) plus the optional-Autobuild note. Added an in-flight guard against duplicate submits via Enter, `role="alert"` on errors, and focus on the success heading.
- `src/components/sections/AiHarnessHero.tsx`: renders the new evolution and delivery notes.
- Removed `public/downloads/ai-harness/malik-ai-harness-v1.zip`, `scripts/build-ai-harness.mjs`, the `build:ai-harness` npm script, and the `archiver` dev dependency (it was used only by that script). `free-stuff/ai-harness/` is kept as archived v1 source and is no longer built or served.
- Apps Script `Code.gs`, the `ai-harness` resource id, and the Sheet schema are unchanged, so no Google-side redeploy is needed. Documented that `Last Downloaded At` now records the latest claim.
- Updated `README.md`, `AGENTS.md`, and `free-stuff/google-apps-script/README.md` for the new delivery model.

### Verification
- `npm run build` (tsc for app and node configs, then vite build) passes. The repo has no lint or test scripts.
- Targeted search of `src`, `public`, `dist`, `index.html`, `package.json`, `netlify.toml`, `README.md`, and `AGENTS.md` found no matches for the old ZIP filename, `/downloads/` paths, `build:ai-harness`, `triggerDownload`, or old download CTA copy. The built bundle contains the repository URL.
- Ran a 36-check Playwright/Chromium end-to-end test against a build whose `VITE_APPS_SCRIPT_URL` pointed at a local mock endpoint, so no test leads reached the production Sheet. All 36 passed. Covered: validation (native and app-level) sends no request; a transport failure retries once, shows the error, keeps the entered values, and shows no CTA; an Apps Script rejection is not retried; a double Enter while in flight sends one request; the payload still carries `name`/`email`/`resourceId`; the CTA appears only after success, points to the repository, and opens it in a new tab; an existing subscriber also gets the CTA; no file download fires in any flow; the old ZIP URL is no longer served as a ZIP; no horizontal overflow at 375, 768, or 1280 px, and the CTA fits the viewport at each.
- Not verified: a live write to the production Apps Script/Sheet. The client request shape and the Apps Script are unchanged from the previously verified flow.

---

## [2026-09-15] — Fix Production-Only AI Harness Claim Failure

### Summary
The AI Harness claim/download flow worked on localhost but failed instantly on production (malikstewart.com) with the generic error message. Root cause: `VITE_APPS_SCRIPT_URL` was never set in Netlify's build environment. Vite bakes `VITE_*` vars in at build time, and a local `.env` (correctly gitignored) has no effect on Netlify's build — nothing in the repo ever told Netlify what the value should be. With the var unset, Vite's dead-code elimination determined the `if (!APPS_SCRIPT_URL)` branch was always true and stripped the entire fetch/retry function body down to just the immediate throw — the production bundle literally did not contain working claim logic.

### Changes
- Added `netlify.toml` with only a `[build.environment]` block setting `VITE_APPS_SCRIPT_URL` to the Apps Script Web App URL. Deliberately did not add `[build]` command/publish settings, since those are already correctly configured (SPA routing via `public/_redirects` was independently confirmed live) and this file should supply only what was actually missing. The URL itself is not a secret — it's the public Web App endpoint called directly from the browser, already documented as such in `.env.example`.

### Verification
- Ruled out CORS and CSP entirely: confirmed no CSP exists anywhere (no `netlify.toml` `_headers`, no CSP `<meta>` tag in `index.html`, and no `Content-Security-Policy` header in the live production response headers), and confirmed zero network requests to `script.google.com` are even attempted in production — CORS can't be the cause if no request is made.
- Found direct, literal proof in the deployed bundle (`https://malikstewart.com/assets/index-*.js`): the compiled `claimResource` function was reduced to `async function wh(e){throw new Error("VITE_APPS_SCRIPT_URL is not configured.")}` — confirming the env var was undefined at build time.
- Reproduced live against production in real Chromium: console showed `Error: VITE_APPS_SCRIPT_URL is not configured.` thrown synchronously on submit, zero requests to `script.google.com` in the network log.
- Simulated Netlify's build-time env injection locally (env var set via shell, `.env` temporarily moved aside) and confirmed the resulting bundle now contains the real Apps Script URL baked in and the throw-stub is gone (0 occurrences).
- Served that corrected build via `vite preview` and ran a full live end-to-end trial: claim succeeded, ZIP downloaded successfully.
- Ran `npm run build` successfully with the normal local `.env` restored.

### Deployment note
This fix only takes effect once Netlify runs a new build that reads `netlify.toml` — pushing this commit and triggering a redeploy is required; it will not retroactively fix the currently-live deployment.

---

## [2026-09-15] — Fix Intermittent AI Harness Claim Failure

### Summary
The AI Harness form intermittently showed "Something went wrong. Please try again." after submission. Root cause: Google Apps Script Web Apps redirect every request to a one-time `script.googleusercontent.com` content URL, and that second hop is observably flaky in production — it intermittently 404s or takes 8-13s+ — even though the underlying `doPost()` and Sheet write had already succeeded. The generic error hid this distinction and gave no diagnostic detail.

### Changes
- `src/lib/claimResource.ts`: retries once on transport-level failure (bad HTTP status, network error, unparseable JSON) with a short delay. Safe to retry because Apps Script (`Code.gs`) dedupes by normalized email — a retried submission updates the existing row instead of duplicating it. A well-formed `{ok:false}` rejection from Apps Script is *not* retried, since that's a genuine rejection, not a transient failure. Added `console.debug`/`console.warn` logging of the raw Apps Script payload and each failed attempt.
- `src/components/sections/AiHarnessForm.tsx`: wrapped `triggerDownload` in its own try/catch (a download-trigger failure after a confirmed claim success is a distinct, separate failure, not a claim failure) and labeled the two existing console.error calls explicitly as CLAIM FAILURE (Apps Script rejected the submission) vs. an unconfirmed transport failure (both retries failed), so the real failure category is visible in dev tools instead of only a generic on-page message.

### Verification
- Reproduced the reported failure live in Chromium before the fix: POST → 302 → GET to the content-echo URL → 404 after ~11s → thrown error → correctly caught and shown as the generic error (confirmed via console: `claimResource request failed: Error: Apps Script request failed with status 404`). Re-ran immediately after with no code changes and it succeeded — confirming the 404 is Google-side infrastructure flakiness, not a deterministic bug.
- Confirmed `src/lib/resources.ts`'s `downloadPath` (`/downloads/ai-harness/malik-ai-harness-v1.zip`) is correct, and that the file exists, is non-zero size, and is a valid, uncorrupted ZIP (`python3 zipfile` test) via the local production preview, with correct `Content-Type: application/zip` and matching `Content-Length`.
- After the fix, ran 8 live end-to-end trials in real Chromium: 8/8 reached a confirmed success state (new or existing subscriber), 7/8 had a directly confirmed ZIP download (the 8th triggered the retry path — confirmed via console log that the Sheet write had already succeeded on attempt 1, since the retry correctly resolved to "existing" for a brand-new email — but the test harness's own download-listener timeout was too short for that unusually long retry sequence; the same download code path was independently confirmed working on other "existing"-status trials). Zero trials ended in the user-facing error state, versus a reproducible failure on the very first attempt before the fix.
- Ran `npm run build` (tsc + vite build) successfully.

### Known tradeoff
Worst case (both attempts hit the slow/flaky path) could take ~25s+ before the user sees a result. Not addressed here since it would require UX changes beyond this defect fix — flagged for a future pass if it proves common in practice.

---

## [2026-09-15] — Fix Netlify Direct-Link 404 on SPA Routes

### Summary
Direct-loading or refreshing a client-side route (e.g. `/free-stuff`, `/free-stuff/ai-harness`) returned Netlify's default 404 because no SPA fallback rewrite existed — Netlify tried to resolve those paths as real files before the client-side router could run.

### Changes
- Added `public/_redirects` with `/*    /index.html    200`, Netlify's documented SPA fallback rewrite (status 200, not a 301/302 — the URL stays visible while `index.html` is served). Vite copies `public/` verbatim into `dist/`, so this lands at `dist/_redirects` automatically on every build.
- Updated the root `README.md`, which still said "no deployment has been configured" — the site is now live on Netlify.

### Verification
- Ran `npm run build`; confirmed `dist/_redirects` exists with the exact expected content, and that `dist/assets/*` and `dist/downloads/ai-harness/malik-ai-harness-v1.zip` are still present as real files.
- `netlify-cli serve` failed with an internal CLI error reproducible even against an unrelated throwaway directory, confirming it's an environment/CLI issue unrelated to this change — not usable for local verification here.
- Built a small local server that faithfully replicates Netlify's documented rewrite semantics (real file wins; otherwise fall back to `index.html` with 200) and served the actual `dist/` output through it. Confirmed via curl and a real Chromium browser: `/`, `/free-stuff`, and `/free-stuff/ai-harness` all return 200 and render correctly on direct load; a full page refresh on `/free-stuff/ai-harness` stays on that URL and re-renders correctly; internal nav (Portfolio → Free Stuff → AI Harness → Back to Free Stuff) still works; real assets (`/assets/*.js`) and the harness ZIP (`/downloads/ai-harness/malik-ai-harness-v1.zip`) are served as themselves, not the HTML fallback; the ZIP download still completes successfully.
- This was a simulation of Netlify's documented behavior, not Netlify's actual production edge — true confirmation still requires checking the live Netlify deploy directly (see report).

---

## [2026-09-15] — Free Stuff / AI Coding Harness Lead Magnet

### Summary
Added a `/free-stuff` resource library and a `/free-stuff/ai-harness` landing page that captures name + email, records the requested resource in a Google Sheet via a Google Apps Script Web App, and immediately serves the AI Coding Harness ZIP. The harness ZIP is generated from the local `~/.agents` global-policy files through an explicit allowlist rather than maintained as a duplicate copy.

### Changes
- Added `/free-stuff` (`src/pages/FreeStuffPage.tsx`) and `/free-stuff/ai-harness` (`src/pages/AiHarnessPage.tsx`) routes to `src/App.tsx`, reusing the existing `LeadGenHeader`.
- Extracted `src/components/layout/MinimalFooter.tsx` from `LeadGenPage.tsx`'s inline footer so it can be shared across `/lead-gen` and the new `/free-stuff` pages.
- Added `src/lib/resources.ts` as the single place to register a downloadable resource (id, copy, download path) so future resources are one array entry plus a matching `RESOURCES` entry in the Apps Script.
- Added `src/lib/claimResource.ts`, which POSTs name/email/resourceId to a Google Apps Script Web App (`VITE_APPS_SCRIPT_URL`) that upserts one subscriber row per normalized email in a Google Sheet — no Supabase or other database involved. A duplicate email updates the existing row instead of erroring.
- Added `free-stuff/google-apps-script/Code.gs` and its setup `README.md` — the Apps Script source of truth (Google's side, not deployable from this repo) plus one-time and redeploy instructions.
- Added `scripts/build-ai-harness.mjs` (`npm run build:ai-harness`), which copies an explicit allowlist of five files from `~/.agents` (CODING.md, DOCUMENTATION.md, GIT.md, SECURITY.md, VERIFICATION.md) into `free-stuff/ai-harness/package/`, redacts one known private cross-reference, scans for secret-like patterns, and zips the result plus the public `free-stuff/ai-harness/README.md` into `free-stuff/ai-harness/dist/malik-ai-harness-v1.zip` and `public/downloads/ai-harness/malik-ai-harness-v1.zip`.
- The `public/downloads/ai-harness/` copy is committed (not gitignored) because `~/.agents` only exists on this machine, not on a deploy/CI server, so the ZIP can't be regenerated at build time — rerun `npm run build:ai-harness` and commit the result whenever `~/.agents` changes.

### Verification
- Ran `npm run build:ai-harness`; confirmed the output ZIP opens, contains the expected 6 files, and the known private cross-reference was redacted.
- Ran `npm run build` (tsc + vite build) successfully.
- Started the dev server and confirmed `/free-stuff`, `/free-stuff/ai-harness`, and the static ZIP download path all respond 200 with correct content.
- Could not complete a rendered-browser/mobile-layout check or a live Apps Script submission in this environment: headless Chromium is missing system NSS libraries (`libnss3`, `libnspr4`) that require `sudo apt-get install`, and no Google Apps Script deployment exists yet to submit against. Both are noted as follow-ups for the user.

---

## [2026-08-30 16:33 EDT] — Engineering Portfolio Repositioning and FirstMove Video Fit

### Summary
Repositioned the portfolio around full-stack engineering, GTM systems, and applied AI/automation, then fixed the FirstMove project demo so its vertical product video is preserved instead of cropped.

### Changes
- Updated portfolio positioning, metadata, README copy, site content, hero copy, contact email, LinkedIn URL, footer copy, and supporting GTM language to lead with Malik's engineering story.
- Reordered the homepage so technical capabilities and engineering projects appear before operational/customer-facing experience.
- Added `src/components/sections/TechnicalProfile.tsx` and related content for skills and education.
- Reworked featured projects around engineering systems including MoreClientsCo, FirstMove, the AI Agent Development Harness, the prospecting assistant, and Chef Gerry Catering.
- Updated reusable project rendering in `src/components/ui/FeaturedProject.tsx` to support video, Loom embeds, visual-only project summaries, links, and configurable video fit behavior.
- Added `videoFit: "contain"` for the FirstMove featured project so its vertical demo displays without unwanted cropping.
- Removed the old Approach section from the active section exports and homepage flow.

### Verification
- Ran `npm run build` successfully after documenting the August 30 changes.

---

## [2026-06-04 14:51 EDT] — Archive Capabilities and Cold Call Recording

### Summary
Archived the Capabilities section from the live page and removed the cold call recording placeholder from the Sales & Outreach section.

### Changes
- Removed `<CapabilityAreas />` from the homepage render order.
- Removed the Capabilities nav link so the header no longer points to an archived section.
- Removed the cold call recording placeholder markup from `ColdCalling.tsx`.
- Removed the unused `videoPlaceholder` content from `src/lib/content.ts`.
- Removed `CapabilityAreas` from the sections barrel export while leaving the component file available for future restoration.

### Verification
- Ran `npm run build` successfully.
- Confirmed the recording placeholder text and capabilities anchor are no longer present in active source paths.

---

## [2026-06-04 13:16 EDT] — Cold Calling & Sales Experience Section

### Summary
Added a new editorial Cold Calling & Sales Experience section between Capabilities and Selected Work without changing the existing sections, typography system, or project layout.

### Changes
- Added `src/components/sections/ColdCalling.tsx` for sales stats, outbound activity details, and a dark navy cold call recording placeholder.
- Added the `coldCalling` content key to `src/lib/content.ts`.
- Exported the new section from `src/components/sections/index.ts`.
- Inserted `<ColdCalling />` between `<CapabilityAreas />` and `<FeaturedProjects />` in `src/App.tsx`.

### Verification
- Ran `npm run build` successfully.
- Started the Vite dev server and verified the local page responds with HTTP 200.
- Confirmed no emoji characters were found in `src` or `CHANGELOG.md`.

---

## [2026-05-28] — Featured Project Videos + Fullscreen Control

### Summary
Replaced the Recent Systems & Automations project card grid with three video-led featured project showcases and added a reliable custom fullscreen button for each video.

### Changes
- Added `src/data/featuredProjects.ts` as the metadata source for featured projects.
- Added `src/components/ui/FeaturedProject.tsx` for reusable video showcase blocks.
- Added `src/components/sections/FeaturedProjectsSection.tsx` to render the three featured projects.
- Updated `src/components/sections/FeaturedProjects.tsx` to render featured video projects instead of the old card grid.
- Renamed featured video files to the expected `demo.mp4` convention:
  - `public/videos/featured/moreclientsco/demo.mp4`
  - `public/videos/featured/prospecting-tool/demo.mp4`
  - `public/videos/featured/firstmove/demo.mp4`
- Added a custom fullscreen button that calls `requestFullscreen()` with `webkitEnterFullscreen()` fallback for iOS Safari.
- Wired FirstMove to use `/images/frames/iphone-frame.png` only for the FirstMove video frame.

### Notes
- Existing project data for Job Automation, Home Chef Jerry, and Movie Analytics remains in `src/lib/content.ts` for future Additional Projects expansion.
- The iPhone frame path is wired, but `public/images/frames/iphone-frame.png` is not currently present in the repo.

---

## [2026-05-26] — Hero Headshot: Replace Placeholder with Real Photo

### Summary
Replaced the `hero.photo` placeholder src in the Hero section with the real headshot image. No layout, spacing, color, or structural changes.

### Change
- **File:** `src/components/sections/Hero.tsx`
- **Element:** `<img>` in the hero right column
- **src:** `hero.photo` (placeholder) → `/assets/images/profile/headsot_0.jpeg`
- **alt:** Updated to `"Malik Stewart — Systems Builder & AI Automation Specialist"`
- **Removed:** `{/* TODO: replace with real photo */}` comment
- All existing classes preserved: `w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700`
- Parallax `ref={imgRef}`, container styles, badge — all untouched

> Note: filename `headsot_0.jpeg` has a typo (missing 'h'); used exact filename as found in `/public/assets/images/profile/`.

---

## [2026-05-26] — Accent Color Shift: Selected Titles to Gold

### Summary
Changed specific title/label elements from navy (`text-primary` / `#00236f`) or muted (`text-on-surface-variant`) to warm gold (`text-secondary` / `#7b5800`). No layout, spacing, content, or structural changes.

### Color Used
- `text-secondary` (`#7b5800`) — dark warm gold; chosen over `secondary-container` (`#fdc656`) for legibility on light backgrounds

### Elements Changed

| File | Element |
|------|---------|
| `src/components/sections/Hero.tsx` | Hero subtitle `h2` — "Systems Builder & AI Automation Specialist" |
| `src/components/sections/CapabilityAreas.tsx` | All three capability card titles `h4` |
| `src/components/sections/Approach.tsx` | All four principle titles `h6` |
| `src/components/ui/ExperienceEntry.tsx` | Company name `p` in each experience entry |

---

## [2026-05-26] — Full Stitch → Modular React Rebuild

### Summary
Rebuilt the Google Stitch portfolio HTML prototype as a complete Vite + React + TypeScript + Tailwind project. All placeholder content replaced with real content. Old router-based file structure replaced with a flat single-page architecture.

### Architecture
- **No router** — single-page with anchor scroll navigation
- **Content centralized** — all text in `src/lib/content.ts`, zero hardcoded strings in components
- **Fully typed** — TypeScript strict mode, zero `tsc --noEmit` errors

### Files Created / Replaced

| File | Purpose |
|------|---------|
| `tailwind.config.ts` | Exact Stitch color system, typography scale, spacing tokens |
| `src/styles/globals.css` | Google Fonts, ticker animation keyframe, soft-shadow, editorial-line |
| `src/lib/content.ts` | All text content: nav, hero, ticker, capabilities, projects, principles, experience, contact, footer |
| `src/components/ui/Button.tsx` | Primary + outline button variants, renders `<a>` or `<button>` |
| `src/components/ui/ProjectCard.tsx` | Project card with hover zoom image |
| `src/components/ui/ExperienceEntry.tsx` | Experience row with optional bottom border |
| `src/components/layout/Header.tsx` | Fixed nav with blur backdrop, smooth-scroll anchors |
| `src/components/layout/Footer.tsx` | Brand, tagline, copyright, external links |
| `src/components/sections/Hero.tsx` | Hero with parallax scroll, reduced spacing, education badge |
| `src/components/sections/Ticker.tsx` | Infinite CSS marquee, duplicated items for seamless loop |
| `src/components/sections/CapabilityAreas.tsx` | 3-column capabilities grid on warm background |
| `src/components/sections/FeaturedProjects.tsx` | 6-project 3-col grid using ProjectCard |
| `src/components/sections/Approach.tsx` | 2-col principles section, numbered 01–04 |
| `src/components/sections/OperationalExperience.tsx` | 12-col resume section using ExperienceEntry |
| `src/components/sections/ContactCta.tsx` | Centered contact with email + LinkedIn/GitHub links |
| `src/App.tsx` | Root component, no router, mounts all sections in order |
| `src/main.tsx` | Vite entry point, imports globals.css |

### Spacing Reductions Applied (per spec)
- Hero: `mb-24 lg:mb-40` → `mb-12 lg:mb-20`
- Ticker banner: `mb-40` → `mb-20`
- Capabilities: `py-32 lg:py-40` → `py-16 lg:py-20`
- Projects: `py-32 lg:py-40` → `py-16 lg:py-20`
- Principles: `py-32` → `py-16`
- Experience: `py-32` → `py-16`
- Contact: `py-32 lg:py-60` → `py-16 lg:py-24`
- Footer: `mt-40` → `mt-0`

### Content Replaced
- All 6 placeholder projects → real projects (MoreClientsCo, Prospecting Tool, FirstMove, Job Automation, Home Chef Jerry, Movie Analytics)
- All 3 placeholder capabilities → real capabilities (AI Automation, Growth Systems, Analytics)
- All 3 placeholder jobs → real experience (MoreClientsCo, IBS Security/Peninsula, Vintek)
- All 4 placeholder principles → real principles
- Contact email: `malik@stewart.design` → `malik@moreclientsco.com`
- Social links: removed Twitter, Dribbble; kept LinkedIn, GitHub
- Hero badge: removed "142+ SYSTEMS OPTIMIZED"; added education credential

### Files Removed
- `src/components/navigation/Navigation.tsx`
- `src/components/project/ProjectCard.tsx` (old)
- `src/components/project/ProjectTemplate.tsx`
- `src/components/layout/Layout.tsx`
- `src/components/ui/SectionHeading.tsx`
- `src/pages/Home.tsx`, `Projects.tsx`, `ProjectDetail.tsx`, `About.tsx`, `Contact.tsx`
- `src/data/projects.ts`, `src/data/experience.ts`
- `src/utils/ScrollToTop.tsx`
- `src/styles/global.css` (old path, replaced by `globals.css`)

### TODOs Remaining
- Replace `hero.photo` placeholder with real headshot
- Replace all 6 project image placeholders with real screenshots
- Update LinkedIn/GitHub URLs in `content.ts` with live profile links
- Implement mobile hamburger menu drawer (currently visual-only)
