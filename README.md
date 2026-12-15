A responsive HTML, CSS, and JavaScript student registration web page created to audit, verify, and fix accessibility issues using AI review, axe-core, and automated browser tests.

# Task 22: Accessibility Fixes

## 1. Project Overview

This project walks through a real accessibility audit workflow on a Student Registration form (`E:\ai\Task 22`):
1. Created an initial web page containing intentional accessibility issues (unassociated `<label>`, missing `alt` text on `banner.svg`, low color contrast, an icon button with no accessible name, removed focus outlines, and non-semantic `<div>` layout).
2. Audited the initial page with an AI reviewer ([`AI_AUDIT.md`](AI_AUDIT.md)) and verified findings using **`axe-core`** via headless browser automation ([`tests/check-a11y.mjs`](tests/check-a11y.mjs)).
3. Fixed every confirmed accessibility problem across [`index.html`](index.html), [`style.css`](style.css), and [`script.js`](script.js), separated real bugs from AI false alarms/overstatements ([`FALSE_ALARMS.md`](FALSE_ALARMS.md)), and wrote repeatable automated browser tests ([`tests/a11y.test.mjs`](tests/a11y.test.mjs)).

---

## 2. Project Structure

```text
Task 22/
├── index.html               # Accessible semantic Student Registration page
├── style.css                # High-contrast responsive CSS with :focus-visible
├── script.js                # Per-field validation, aria-invalid/aria-expanded, live feedback
├── banner.svg               # Local header banner graphic
├── server.mjs               # Lightweight Node static server for local testing
├── package.json             # Dependencies (axe-core, playwright-core) & scripts
├── tests/
│   ├── check-a11y.mjs       # Runs axe-core against the live local page
│   └── a11y.test.mjs        # Repeatable desktop, keyboard, validation, and mobile tests
├── screenshots/             # Folder reserved for genuine screenshot evidence
├── AI_AUDIT.md              # Initial AI reviewer findings before fixes
├── ACCESSIBILITY_REPORT.md  # Actual axe-core results before vs. after fixes
├── FALSE_ALARMS.md          # AI claims vs. axe-core / WCAG verification
├── README.md                # Project documentation and commands
└── .gitignore               # Excludes node_modules/, .env, *.log
```

---

## 3. Installation and Run Commands (Windows CMD)

1. Open Windows Command Prompt inside `E:\ai\Task 22`:
   ```cmd
   cd /d "E:\ai\Task 22"
   ```
2. Install dependencies (`axe-core` and `playwright-core`; uses locally installed Google Chrome or Microsoft Edge):
   ```cmd
   npm install
   ```
3. Start the local web server:
   ```cmd
   npm run serve
   ```
   Open `http://127.0.0.1:4173` in your browser. Press `Ctrl + C` in CMD to stop the server.

---

## 4. How to Run the Accessibility Checker & Automated Tests (Windows CMD)

Run `axe-core` audit against the live page:
```cmd
cd /d "E:\ai\Task 22"
npm run a11y
```

Run the automated repeatability & interaction test suite (`node --test`):
```cmd
cd /d "E:\ai\Task 22"
npm test
```

---

## 5. Before-and-After Accessibility Findings

| Check | Before Fixes | After Fixes |
|---|---|---|
| **`axe-core` Passes** | `19` | **`33`** |
| **`axe-core` Violations** | **`7`** (`button-name`, `color-contrast` x2, `image-alt`, `label`, `landmark-one-main`, `page-has-heading-one`, `region`) | **`0`** |
| **`axe-core` Incomplete** | `0` | **`0`** (SVG `<text>` replaced with pure `<path>`/`<circle>`) |
| **Keyboard Focus Visible** | Disabled (`*:focus { outline: none; }`) | High-contrast `:focus-visible` (`3px solid #1d4ed8`) verified via `Tab` test |
| **Screen Reader Feedback** | Unlabeled `#email` placeholder, static `#formFeedback`, missing `aria-expanded` | `<label>` on all fields, `aria-invalid` + `aria-describedby`, `aria-live` status/alerts, dynamic `aria-expanded` |
| **Automated Tests (`npm test`)** | Not yet created | **`5 passed, 0 failed`** (desktop, labels/semantics, keyboard `Tab`/`Enter`, validation/submit, `375px` mobile) |

See [`ACCESSIBILITY_REPORT.md`](ACCESSIBILITY_REPORT.md) and [`FALSE_ALARMS.md`](FALSE_ALARMS.md) for complete details.

---

## 6. Screenshots

### Local Static Server Running (`npm run serve`)

![Local Static Server Running in VS Code](screenshots/task22-local-server.png)

VS Code terminal running `npm run serve` inside `E:\ai\Task 22`, serving the accessible Student Registration page at `http://127.0.0.1:4173`.

### Accessible Student Registration Form

![Accessible Student Registration Page](screenshots/task22-accessible-form.png)

Accessible Student Registration interface displaying the portal banner, semantic `<h1>` heading, `?` help button (`aria-label`), required field note, visible `<label>` elements, and high-contrast submit button.

### Form Input & Visible Keyboard Focus

![Filled Registration Form with Focus Outline](screenshots/task22-filled-form-focus.png)

Filled registration form (`Gowsick`, `24ai032@nandhaengg.org`, `Information Technology`, `24AI032`) showing the high-contrast focus ring on the `Register Number` field.

### Registration Submission Confirmation

![Registration Confirmation Status Message](screenshots/task22-submission-success.png)

Live status confirmation (`"Registration submitted for Gowsick (24AI032, IT)."`) displayed after valid form submission.

---

## 7. What I Learned & AI Usage Disclosure

- **What I learned:** Automated checkers like `axe-core` catch critical programmatic errors (`image-alt`, `button-name`, `color-contrast`, `label`), yet miss real usability barriers like `outline: none` or placeholder-only labels (`axe-core` treats `placeholder` as a fallback `label` pass!). Combining AI review, automated `axe-core` audits, and manual keyboard/screen-reader checks produces genuinely accessible UIs.
- **AI usage disclosure:** An AI subagent audited the initial page (`AI_AUDIT.md`) and assisted with fixes and test scripts. Every `axe-core` pass/violation/incomplete count and all 5 Playwright tests were executed directly against local Chromium via `tests/check-a11y.mjs` and `tests/a11y.test.mjs`.
