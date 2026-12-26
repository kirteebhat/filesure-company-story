# Security and privacy audit

Audit date: 26 December 2026. It covers the source code, the documents, the build output, the dataset and the full commit history.

This is not a penetration test, and the pattern scans below are not exhaustive.

## Scope and method

1. **Every commit, every file version.** Searched for secret formats, personal identifiers, email addresses and local machine paths.
2. **Current tree and untracked files.** `git status --ignored` was checked. Ignored folders (`node_modules/`, `dist/`, `coverage/`, `tsconfig.tsbuildinfo`) are not published.
3. **Runtime code.** The source was searched for network calls, storage, HTML injection, analytics and external hosts.
4. **Build output.** `dist/` was searched for secrets, personal data, source maps and development-page content.
5. **Dataset.** `data/raw/filings.json` was checked for personal data.

## Results at a glance

| Area | Result |
|---|---|
| Secrets (tokens, keys, passwords, private keys) | **None found**, in any commit |
| Personal email addresses | **None found**, in file content or commit metadata |
| Personal identifiers (phone, PAN, Aadhaar-style numbers) | **None found** |
| Local machine paths (`C:\Users…`) in content | **None found** |
| `.env` or environment files | **None present**; `.gitignore` excludes them |
| Runtime network calls, storage, cookies, analytics | **None** |
| Development-only page in the production build | **Not present** |
| Source maps in the production build | **None** |
| AI development transcripts | Not included in this repository |

## Findings

Ratings: **High** must be resolved before release. **Medium** should be resolved or explicitly accepted. **Low** and **Info** need no action beyond the note.

### F1. Development preview page in the repository

- **Where:** `design-system.html` and `src/preview/`. The page shows swatches, components and a placeholder search field.
- **Risk:** low. It is excluded from the production build (checked: `dist/` contains no `design-system` file and no matching text). It is documented as development-only in the README.
- **Recommendation:** keep it. It documents the design system and has its own browser check.
- **Status:** accepted with note.

### F2. Fictional names and bank in the dataset

- **Where:** `data/raw/filings.json`. The file's own `note` field says "This company and every figure are made up." It names individuals (for example Meera Joshi, Arvind Rao and Farah Khan) and a lender, "Sample Bank".
- **Risk:** info. The data is labelled fictional. The names are not sensitive identifiers, and the pattern scan found no phone numbers, PAN-style numbers or email addresses.
- **Recommendation:** keep the file byte for byte, as the project requires.
- **Limit:** whether any of these invented names also belongs to a real person was not checked.
- **Status:** accepted.

### F3. Secret scan and sensitive file check

- **Where:** every commit, every file version, and the working tree.
- **Result:** no matches for API key formats, private key blocks, GitHub or cloud tokens, or `password`, `secret`, `token` or `api_key` assignments. `.env` and `.claude/settings.local.json` are excluded by `.gitignore` and are not present in history.
- **Limit:** pattern matching does not catch every secret. The repository has no credentials to rotate.
- **Status:** clear.

### F4. Local paths and machine details

- **Where:** every commit and the working tree.
- **Result:** no `C:\Users` paths and no user-directory names in any tracked content.
- **Status:** clear.

### F5. Build output and ignored folders

- **Where:** `dist/`, `coverage/`, `node_modules/`, `tsconfig.tsbuildinfo`.
- **Result:** all are ignored by `.gitignore`. `dist/` has no source maps, secrets or personal data. `coverage/` holds local coverage reports with source excerpts; it is not published.
- **Status:** clear.

## Application security

| Topic | Finding |
|---|---|
| Network requests at run time | None. The page does not fetch data, fonts or scripts from other hosts. Fonts are bundled from npm packages |
| Storage | None. No cookies, `localStorage` or `sessionStorage` |
| User input | The filter and the year selection change only the page. No form is submitted, and no input is sent anywhere |
| HTML injection | None. The source does not use `innerHTML`, `dangerouslySetInnerHTML` or `eval` |
| External links | One outbound link, to the dataset source. Links do not use `target="_blank"` |
| Analytics and third-party scripts | None |
| Source maps | Not published |
| Headers | Set in `vercel.json`; not verifiable until deployed. See [DEPLOYMENT.md](DEPLOYMENT.md) |
| Dependencies | `npm audit` reports 0 vulnerabilities (see the testing section of PROJECT_PROGRESS.md) |

## Limits

- Pattern matching can miss a secret or identifier written in an unusual form.
- Response headers and the host's behaviour can only be checked after deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them.
- No Content-Security-Policy is set yet. [DEPLOYMENT.md](DEPLOYMENT.md#headers) explains why.

No finding is open.
