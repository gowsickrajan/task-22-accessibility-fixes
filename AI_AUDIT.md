# AI Accessibility Audit (`AI_AUDIT.md`)

This file records the initial audit performed by an independent AI Accessibility Reviewer on the **original** [`index.html`](index.html), [`style.css`](style.css), and [`script.js`](script.js) before fixes were applied, followed by a comparison note against actual `axe-core` verification.

---

## 1. AI Audit Prompt Used

> "Read E:\ai\Task 22\index.html, E:\ai\Task 22\style.css, and E:\ai\Task 22\script.js. Perform an accessibility audit of this student registration web page against WCAG 2.1 Level AA. List every accessibility issue you find (including missing labels, image alt text, color contrast, accessible button names, focus visibility, semantic landmarks, live regions/ARIA, and form validation). Include line numbers, evidence, and recommended fixes."

---

## 2. AI Reviewer Findings (Initial Page)

### Finding 1 – Missing Image Alternative Text
- **Location:** `index.html` line 13 (`<img src="banner.svg" class="portal-banner" />`)
- **WCAG Criterion:** 1.1.1 Non-text Content (Level A)
- **Severity claimed:** High
- **AI recommended fix:** Add descriptive `alt` text (or `alt=""` if decorative).

### Finding 2 – Unassociated Label & Placeholder-Only Input
- **Location:** `index.html` lines 31–32 (`<div class="field-title">Full Name</div>` + `#fullName`) and lines 35–37 (`#email` with only `placeholder`)
- **WCAG Criteria:** 1.3.1, 3.3.2, 4.1.2 (Level A)
- **Severity claimed:** High
- **AI recommended fix:** Use `<label for="fullName">` and add `<label for="email">Student Email</label>`.

### Finding 3 – Missing `autocomplete` Attributes
- **Location:** `index.html` lines 32, 36 (`#fullName`, `#email`)
- **WCAG Criterion:** 1.3.5 Identify Input Purpose (Level AA)
- **Severity claimed:** Medium
- **AI recommended fix:** Add `autocomplete="name"` and `autocomplete="email"`.

### Finding 4 – Button Without Accessible Name or Disclosure State (`#infoBtn`)
- **Location:** `index.html` lines 16–21; `script.js` lines 10–19
- **WCAG Criteria:** 4.1.2, 1.1.1 (Level A)
- **Severity claimed:** High
- **AI recommended fix:** Add `aria-label`, `aria-expanded`, and `aria-controls="helpText"`, updating `aria-expanded` in `script.js`.

### Finding 5 – Global Removal of Keyboard Focus Indicator
- **Location:** `style.css` lines 5–7 (`*:focus { outline: none; }`)
- **WCAG Criterion:** 2.4.7 Focus Visible (Level AA)
- **Severity claimed:** High
- **AI recommended fix:** Remove `*:focus { outline: none; }` and provide high-contrast `:focus-visible` outlines.

### Finding 6 – Poor Text Contrast & Weak Border Contrast
- **Location:** `style.css`:
  - `.subtitle` (`#a3b3c6` on `#ffffff`)
  - `.submit-btn` (`#ffffff` on `#93c5fd`)
  - `input, select` & `.icon-btn` borders (`#cbd5e1` / `#e2e8f0` on `#ffffff`)
- **WCAG Criteria:** 1.4.3 Contrast (Minimum), 1.4.11 Non-text Contrast (Level AA)
- **Severity claimed:** High
- **AI recommended fix:** Darken `.subtitle` (`#475569`), darken `.submit-btn` (`#1d4ed8`), and darken borders to at least `#64748b`.

### Finding 7 – Missing `<main>` Landmark & Skipped Heading Level (`<h2>` without `<h1>`)
- **Location:** `index.html` lines 10–15 (`<div class="page-wrapper">` and `<h2 class="page-title">`)
- **WCAG Criteria:** 1.3.1, 2.4.1, 2.4.6
- **Severity claimed:** Medium
- **AI recommended fix:** Use `<main>` (and `<header>`) landmarks and `<h1>` as the top heading.

### Finding 8 – Missing Live Region for Feedback Messages
- **Location:** `index.html` line 54 (`<div id="formFeedback" class="feedback" hidden></div>`); `script.js` lines 21–27
- **WCAG Criterion:** 4.1.3 Status Messages (Level AA)
- **Severity claimed:** Medium
- **AI recommended fix:** Add `aria-live` (`role="alert"` / `role="status"`) so dynamic validation errors and confirmations are announced.

### Finding 9 – Missing Required Indicators, Specific Field Error Linking, & Weak Email Check
- **Location:** `index.html` lines 29–52; `script.js` lines 29–53
- **WCAG Criteria:** 3.3.1, 3.3.2, 3.3.3, 4.1.2, 2.4.3
- **Severity claimed:** Medium
- **AI recommended fix:** Add `required` / `aria-required="true"` + visible indicators, pinpoint invalid fields with `aria-invalid` + `aria-describedby`, focus the first invalid field, and validate email format properly.

---

## 3. Verification Status Summary

See [`ACCESSIBILITY_REPORT.md`](ACCESSIBILITY_REPORT.md) for the exact automated **`axe-core`** results before and after fixes, and [`FALSE_ALARMS.md`](FALSE_ALARMS.md) for which AI claims were confirmed vs. unsupported/nuanced upon verification.
