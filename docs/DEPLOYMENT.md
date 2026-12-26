# Deployment

Status: **not deployed.** Nothing has been published, and no hosting account has been created or linked. The chosen host is **Vercel**. The configuration is in [`vercel.json`](../vercel.json). It was checked against Vercel's published schema, but it has not been run on Vercel. Deployment waits for the author's approval.

## What is deployed

A static build. There is no server code, database, login or environment variable.

| Item | Value |
|---|---|
| Install command | `npm ci` (installs exactly what `package-lock.json` lists) |
| Build command | `npm run build` (type check, then `vite build`) |
| Output directory | `dist/` |
| Framework preset | Vite (static) |
| Node version | 24, pinned by `engines` in `package.json`. This overrides Vercel's project setting, whose default for new projects is newer than the version tested here |
| Root path | `/`. Asset paths assume the site is served from the domain root |
| Routing | No client-side routes. State is in the query string (`?year=`) and the hash (`#filing-…`), so no rewrite rules are needed |
| 404 page | The host's default. No rewrite sends unknown addresses to the page |
| Environment variables | None. The source does not read `import.meta.env` or `process.env` |
| Source data | Bundled into the JavaScript at build time from `data/raw/filings.json` |

The development preview (`design-system.html`) is not part of the build. `vite.config.ts` builds only `index.html`. Check that `dist/` contains no `design-system` file after every build.

## Steps (when approved)

1. Confirm that [SECURITY_AND_PRIVACY_AUDIT.md](SECURITY_AND_PRIVACY_AUDIT.md) has no open finding.
2. Commit the finished work, then run the local checks: `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `python scripts/audit/verify.py`, `npm audit`.
3. Confirm `dist/` contains `index.html`, `robots.txt`, `favicon.png`, `filesure-logo.png` and `assets/`, with no `design-system` file and no source maps.
4. Deploy by one of the two routes below.
5. Open the public address in a private window with no sign-in and run [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) against it.
6. Record the address, the commit deployed and the results in `PROJECT_PROGRESS.md`.

### Route A: from a Git repository

1. Push the repository to GitHub, public or private.
2. In Vercel choose **Add New, Project**, then import the repository. Leave the root directory as it is.
3. Check that the settings shown match the table above; they come from `vercel.json`. Add no environment variables.
4. Deploy. Later pushes to `main` deploy again, and other branches get preview addresses.

### Route B: from this folder, without a Git host

1. `npx vercel login`, then `npx vercel` for a preview deployment. This creates a `.vercel` folder, which Git ignores.
2. Check the preview, then run `npx vercel --prod`.

Use the production address for the submission. Preview addresses can ask visitors to sign in to Vercel. Confirm in a private window that the address you share does not (Project, Settings, Deployment Protection).

## Headers

`vercel.json` sets these on every response. Verify them after deployment, for example with `curl -I <address>`:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`

There is no Content-Security-Policy. The page uses inline style attributes, so a policy has to be tested against a real deployment first.

## Indexing

The page sends `<meta name="robots" content="noindex">` and `robots.txt` allows crawling. This means search engines may read the page but are asked not to list it. This is the approved setting for a submission shared by direct link. See [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md#seo-and-indexing).

## Rollback

Each deployment is a full static build. To roll back, promote the previous deployment on the host, or redeploy the previous commit. No data migration is involved.
