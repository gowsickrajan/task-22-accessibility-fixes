# Accessibility Report (`ACCESSIBILITY_REPORT.md`)

**Tool Used:** `axe-core` (`4.10.2` / Deque rules `4.14`) via `playwright-core` (`1.50.0`) headless Chromium  
**Audit Script:** [`tests/check-a11y.mjs`](tests/check-a11y.mjs) (`npm run a11y`)  
**Automated Test Suite:** [`tests/a11y.test.mjs`](tests/a11y.test.mjs) (`npm test`)

---

## 1. Before Fixes – Actual `axe-core` Output

**Command:** `npm run a11y`  
**Result:** **`Passes: 19 | Violations: 7 | Incomplete: 0`** (exit code `1`)

| Rule ID | Impact | Target(s) | Observed Failure Summary |
|---|---|---|---|
| `button-name` | Critical | `#infoBtn` | Help icon button had no inner text, `aria-label`, or `aria-labelledby`. |
| `color-contrast` | Serious | `.subtitle`, `.submit-btn` | `.subtitle` `#a3b3c6` on `#ffffff` measured **`2.13:1`** (< `4.5:1`); `.submit-btn` `#ffffff` on `#93c5fd` measured **`1.8:1`** (< `4.5:1`). |
| `image-alt` | Critical | `img` (`banner.svg`) | Banner `<img>` lacked an `alt` attribute. |
| `label` | Critical | `#fullName` | Used `<div class="field-title">` instead of `<label for="fullName">` with no accessible name. |
| `landmark-one-main` | Moderate | `html` | Document had no `<main>` landmark. |
| `page-has-heading-one` | Moderate | `html` | Page started at `<h2>` with no `<h1>`. |
| `region` | Moderate | `img`, `h2`, `.subtitle`, `.field-group:nth-child(1..4)` | Page content lived outside semantic landmark regions. |

*(Additional manual findings missed by `axe-core` on the initial page: `*:focus { outline: none; }` hid keyboard focus, `#email` relied solely on `placeholder` which `axe-core` accepted under `non-empty-placeholder`, and `#formFeedback` lacked an `aria-live` region.)*

---

## 2. Fixes Applied

1. **Proper `<label>` associations & required cues ([`index.html`](index.html)):**
   - Replaced `<div class="field-title">Full Name</div>` with `<label for="fullName">`.
   - Added persistent `<label for="email">` for `#email`.
   - Added visible `*` required markers, `required`, `aria-required="true"`, and per-field inline `<span id="...-error">` error descriptions linked via `aria-describedby`.
2. **Meaningful image alternative text ([`index.html`](index.html)):**
   - Added `alt="Student Registration Portal banner for Academic Year 2026-2027 enrollment"` to `banner.svg`.
3. **Improved color contrast & UI borders ([`style.css`](style.css)):**
   - Changed `.subtitle` text color from `#a3b3c6` (`2.13:1`) to `#475569`.
   - Changed `.submit-btn` background from `#93c5fd` (`1.8:1`) to `#1d4ed8` with `#ffffff` text.
   - Darkened form input/button borders from `#cbd5e1` to `#64748b`.
4. **Accessible button name & disclosure state ([`index.html`](index.html), [`script.js`](script.js)):**
   - Added `aria-label="Registration help"`, `aria-expanded="false"`, and `aria-controls="helpText"` to `#infoBtn`, updating `aria-expanded` in `script.js`.
   - Replaced `<text>?</text>` inside `#infoBtn`'s `<svg>` with pure SVG `<path>`/`<circle>` strokes, resolving `axe-core`'s `label-content-name-mismatch` incomplete check (`Incomplete: 1 -> 0`).
5. **Keyboard navigation & visible focus ([`style.css`](style.css), [`script.js`](script.js)):**
   - Removed `*:focus { outline: none; }` and added `:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }`.
   - On validation failure, sets `aria-invalid="true"` and moves focus to the first invalid field.
6. **Semantic HTML & live status announcements ([`index.html`](index.html), [`script.js`](script.js)):**
   - Wrapped content in `<main>` and `<header>`, promoted title to `<h1>`, and configured `#formFeedback` with `role="alert"` / `role="status"` and `aria-live`.

---

## 3. After Fixes – Actual `axe-core` & Test Results

### Automated `axe-core` Audit (`npm run a11y`)
- **`Passes: 33 | Violations: 0 | Incomplete: 0`** (exit code `0`)

### Automated Playwright + `axe-core` Test Suite (`npm test`)
All **5/5** automated tests passed (`0` failed):

| Test | What Was Verified | Status |
|---|---|---|
| `desktop view passes axe-core with zero violations` | Full `axe.run(document)` at `1280x800` -> `0` violations | **PASS** |
| `all inputs, images, and buttons expose accessible names and semantics` | Every input/select has `labels.length > 0`, banner `alt` + image loaded, `#infoBtn` `aria-label` + `aria-expanded="false"`, `<main>`, `<h1>` | **PASS** |
| `keyboard tab order shows visible focus and help button toggles aria-expanded` | `Tab` focuses `#infoBtn` with non-zero outline; `Enter` sets `aria-expanded="true"` | **PASS** |
| `form validation announces errors, remains axe-clean, and submits valid data` | Empty submit focuses `#fullName`, sets `aria-invalid="true"`, passes `axe.run(document)` with `0` errors; valid submit shows `role="status"` confirmation | **PASS** |
| `mobile viewport (375px) has no horizontal overflow and passes axe-core` | Zero horizontal overflow (`scrollWidth <= innerWidth`) and `0` `axe-core` violations at `375x812` | **PASS** |
