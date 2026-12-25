# Design system: company story

Preview: `npm run dev`, then `/design-system.html`. Tokens: `src/styles/tokens.css`.

## 1. Where the values come from

| Source (read 25 Dec 2026) | Used for |
|---|---|
| careers.filesure.in `ds/tokens.css`, `ds/kit.css`, `careers.css` (generated from FileSure's web app styles) | Colours, type steps, spacing, radii, shadows, motion, buttons, chips, header |
| api.filesure.in `tokens.css` ("Source of truth: Filesure Design System.fig") | Confirms brand, rust and text colours; larger spacing steps |
| api.filesure.in `assets/filesure-logo.png`, careers favicon | Logo, favicon |
| Sample company report pages | Source lines under tables, "Calculated" marks, number style |

**Limit:** filesure.in itself refused automated access, so none of this has been compared with the live company page. Screenshots are still the open item.

**Labels:** *observed* = copied from the sources. *Proposed* = our extension.

## 2. Principles

1. **Every figure carries its filing.** The source reference is the signature element.
2. **Lavender means you can act on it.** Data uses its own colours.
3. **Editorial, not dashboard.** Headline numbers sit on the page; cards are for self-contained objects; sections are separated by space and hairlines.
4. **Doubt is visible and calm.** Words plus icon, never colour alone, no alarm styling for unproven problems.
5. **Little motion.** Hover, press and disclosure only. No entrance or scroll animation. Charts do not animate.

## 3. Colour

| Role token | Value | Origin | Contrast on white |
|---|---|---|---|
| `--color-text` | #192839 | observed | 14.96 |
| `--color-text-body` | #545454 | observed | 7.57 |
| `--color-text-muted` | #6b6e78 | observed | 5.09 |
| `--color-brand` | #a860b9 | observed | 4.17: large marks and focus outline only |
| `--color-action` | #864d94 | observed (FileSure's hover) | 6.00 |
| `--color-action-press` | #6b3d77 | **proposed** | |
| `--color-action-soft` / `-line` | #f6eff8 / #e4cee9 | observed | |
| `--color-check` / `-soft` / `-line` | #864606 / #fff6ed / #e4cbb2 | observed rust | |
| `--color-error` / `-soft` | #b42318 / #fef2f2 | observed | |
| `--color-surface`, `--color-line` | #fafafa, #e5e7eb | observed | |
| `--color-revenue` / `profit` / `loss` / `flag` | #3563c9 / #1f8a5b / #b42318 / #b26b00 | observed company-page chart tokens | 5.56 / 4.33 / 6.57 / 4.20 |

**Deliberate differences from FileSure**
- Filled buttons and links use #864d94, not #a860b9, because white 14px text on #a860b9 is 4.17:1.
- The focus indicator is a 2px #a860b9 outline. The app's #f2e7f5 ring is too faint to meet 3:1.
- #777777, #8a8d96 and #a4a4a4 text greys are not used.

Tailwind's default palette is removed, so only token colours exist. Light theme only.

## 4. Type

Geist (text) and Geist Mono (filing IDs, raw fields), self-hosted through Fontsource.

| Class | Phone | From 768px | Weight | Use |
|---|---|---|---|---|
| `t-display` | 32 | 40 | 600 | Company name |
| `t-headline` | 24 | 32 | 600 | Section |
| `t-title` | 20 | 24 | 600 | Finding |
| `t-subtitle` | 16 | 16 | 600 | Chart, record |
| `t-lead` | 18 | 20 | 400 | Plain summary, max 680px |
| body | 16 | 16 | 400 | Text |
| `t-small` / `t-caption` | 14 / 12 | 14 / 12 | 400 | Notes / units |
| `t-figure` | 40 | 56 | 600, tabular | Headline number |

Sizes are in rem. Headings are sentence case, as FileSure writes them (this overrides the Title Case rule in the web guidelines). No all-caps labels above headings.

## 5. Space, width, breakpoints

- 4px grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96 (observed).
- Section gap 40px on phones, 64px from 768px (proposed). Gutter 16px then 24px.
- Widths: reading 680, story 960 (proposed), page 1200 (observed). Vary them: text narrow, charts and tables wider.
- Breakpoints 640, 768, 1024, 1200 (**proposed**, consolidating observed 640, 767, 1024 and the 1200px container).

## 6. Shape and depth

Radii: 6 controls, 10 fields, 14 cards, pill for chips. One card shadow (`0 2px 20px rgba(0,0,0,.04)`); a stronger one only for tooltips.

## 7. Components

| Component | Variants | Rules |
|---|---|---|
| `Button` | primary, secondary, soft, ghost; md 40px, lg 48px | One primary per view. 44px hit area on touch |
| `Card` | panel, aside, check | Do not wrap every item in a card |
| `Badge`, `StatusBadge` | confirmed, check, revised, missing, asFiled | Fixed words and icons for data status |
| `SourceRef` | | Filing ID and filed date; opens the raw record in place |
| `Figure` | | Label, value, note, then status and source |
| `TextField`, `Select`, `SegmentedControl` | | Visible labels; native controls |

Icons: Lucide, stroke 1.6, 14 to 16px, decorative ones hidden from screen readers (FileSure uses 1.5 to 1.6 line icons).

## 8. Charts

- One measure per chart, one y-axis. Revenue and profit are two charts.
- Values in ₹ crore on the axis; lists, tables and tooltips use lakh or crore.
- Round axis steps. The minus sign must be visible.
- Missing year: keeps its slot, dashed box "n/a", and a written line. Never a zero bar.
- Doubtful value: plotted as filed, amber hatch, "?" marker, written line. Never rescaled.
- Loss: below zero, red, and listed as "(loss)".
- Every chart has a table view. No animation. Bars at most 36px, 4px rounded ends.
- "Years ending March" assumes the April to March financial year.
- Palette run through the dataviz validator: passes; red and green sit in the band where a second cue is required, which position and labels provide.

## 9. Voice

Short sentences, plain words, "Filed on" for dates, "Needs verification" for doubt, "Missing information" for absence, "Confirmed in the records" for what the records themselves show.
