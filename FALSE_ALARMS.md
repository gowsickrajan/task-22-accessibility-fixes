# False Alarms & Nuanced AI Audit Claims (`FALSE_ALARMS.md`)

Comparing the initial AI audit ([`AI_AUDIT.md`](AI_AUDIT.md)) against actual **`axe-core`** checks and WCAG 2.1 guidelines separated real accessibility bugs from non-failing or overstated items.

---

## 1. AI Claims That Were Not Automated Violations or Needed Clarification

### 1. Missing `autocomplete` on `#fullName` and `#email` (AI Finding 3)
- **What AI claimed:** Missing `autocomplete` attributes on `#fullName` and `#email` violates WCAG 1.3.5 (Identify Input Purpose).
- **What verification showed:**
  - `axe-core` did **not** flag missing `autocomplete` (`autocomplete-valid` only checks whether an existing `autocomplete` value is syntactically valid).
  - `registerNumber` has no standard HTML `autocomplete` token at all, and on a standalone single-use demo form, omitting `autocomplete` does not block screen reader or keyboard use.
- **Verdict:** **Not an `axe-core` failure**, though adding `autocomplete="name"` and `autocomplete="email"` was still kept as a helpful autofill enhancement.

### 2. Weak Email Validation Logic Flagged as an Accessibility Error (AI Finding 9)
- **What AI claimed:** Checking `!email.includes("@") || !email.includes(".")` is an accessibility issue under WCAG 3.3.1/3.3.3.
- **What verification showed:**
  - Strict email regex matching (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) improves **functional form validation**, not DOM accessibility itself—`axe-core` cannot and does not fail a page for simple JavaScript string checks.
  - What *was* genuinely helpful for accessibility was pinpointing individual invalid fields (`aria-invalid="true"` + `aria-describedby`) and moving focus to the first invalid control.
- **Verdict:** **Partial false alarm on WCAG classification** (functional bug vs. accessibility violation), though improving both email regex and per-field error descriptions improved overall usability.

### 3. `.icon-btn` Background Fill Contrast `#e2e8f0` on `#ffffff` (`1.24:1`) (AI Finding 6)
- **What AI claimed:** Mentioned `#e2e8f0` background fill on `#ffffff` (`1.24:1`) fails WCAG 1.4.11 Non-text Contrast alongside `#cbd5e1` borders.
- **What verification showed:** Under WCAG 1.4.11, a UI component's *identifying boundary* or adjacent visual cue (here, the button's `1px` border and `?` icon) only needs `3:1` contrast—the button fill itself does not need to exceed `3:1` against `#ffffff` once a dark border (`#64748b`) and dark icon (`#1e293b`) are present.
- **Verdict:** **Nuanced overstatement regarding the fill color**, though darkening the border (`#64748b`) and icon (`#1e293b`) ensured clear 3:1+ boundary contrast cleanly.

---

## 2. Reverse Lesson: Genuine Issues Missed by `axe-core` That AI Caught

Not every difference was a false alarm—several genuine WCAG issues were **caught by AI review and missed by `axe-core`**:
1. **Placeholder-only `#email` field:** `axe-core` marked `#email` as passing `label` solely via `non-empty-placeholder`, even though placeholders disappear once typing begins (WCAG 3.3.2).
2. **Removed keyboard focus outline (`*:focus { outline: none; }`):** Automated `axe-core` rules did not check whether `:focus` outlines were suppressed (WCAG 2.4.7 Focus Visible), whereas AI review and our manual keyboard `Tab` test caught it directly.
3. **Missing `aria-live` status region & `aria-expanded` toggle state:** `axe-core` only audits static DOM snapshots unless triggered mid-interaction, so missing live-region announcements (`role="alert"` / `aria-live`) required manual/AI code review.
