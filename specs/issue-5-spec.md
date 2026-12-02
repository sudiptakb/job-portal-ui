# Technical Specification --- Issue #5

## 1. Issue Overview

| Field | Value |
| --- | --- |
| Title | Inside the footer, when hover onto the "Privacy Policy" nothing being displayed |
| Description | Hovering the footer "Privacy Policy" text shows nothing. It should show text about the privacy policy. |
| Labels | None |
| State | CLOSED (fixed in PR #7, `fix/footer-privacy-policy-tooltip`, commit 8a32919) |
| Priority | Low |

## 2. Problem Analysis

- Before the fix, "Privacy Policy" in `src/components/Footer.jsx` was plain text with no hover feedback. The issue has no comments and no extra reproduction beyond the screenshot.
- Verified in the repo: the link is now wrapped in the shared `Tooltip` (`src/components/Tooltip.jsx`) with `id="privacy-policy-tooltip"`, `align="start"` and help text. The text says account, profile and application details are used to run JobPortal and are saved in the browser's local storage.
- The element is an `<a>` with no `href`, with `tabIndex={0}`, `aria-describedby` and `cursor-help`. It is not a navigation link, so there is no Privacy page to link to.

## 3. Proposed Solution

No further code change is needed. The fix reuses `Tooltip`, the same pattern as Terms of Service, Cookie Policy (#3 and #6) and Contact Us (#9).

- `align="start"` keeps the first footer item's tooltip from being clipped at the left edge.
- Check that the tooltip text matches the app's real data handling. The app uses mock data and localStorage with no API, so the wording looks accurate. Confirm this against `AuthContext` and `JobContext` before calling the text final.

## 4. Step-by-Step Implementation

1. Confirm `privacy-policy-tooltip` exists in `Footer.jsx` (already true).
2. Run `npm run lint`.
3. Run `npm run dev` and do the manual checks below.
4. Tweak the tooltip text only if it does not match the actual data storage.

## 5. Verification Strategy

### Unit Tests

- The repo has no test runner configured, so none are proposed.
- If one is added later: render `<Footer />` → an element with `role="tooltip"` and id `privacy-policy-tooltip` contains the help text, and the trigger has `aria-describedby="privacy-policy-tooltip"`.

### Integration Tests

- None applicable.

### Manual Checks

- Hover "Privacy Policy" → the tooltip shows the title and text.
- Tab to it → the tooltip appears on focus.
- Narrow viewport (~320px) → the tooltip is not clipped on the left.
- Hover the tooltip itself → it stays open.

## 6. Files to Modify

| File Path | Nature of Change |
| --- | --- |
| `src/components/Footer.jsx` | None expected (fix already applied). Text edit only if inaccurate. |

## 7. New Files to Create

| File Path | Purpose |
| --- | --- |
| None | --- |

## 8. Existing Utilities to Leverage

| Utility | Benefit |
| --- | --- |
| `Tooltip` (`src/components/Tooltip.jsx`) | Hover and focus reveal, ARIA `role="tooltip"`, `align` prop. |
| Sibling footer tooltips | Consistent `id`, `title`, `text` and `aria-describedby` pattern. |

## 9. Acceptance Criteria

- Hovering or focusing "Privacy Policy" displays privacy text.
- `npm run lint` passes.
- No regressions to other footer tooltips.
- Tests: none added (no test runner in repo).

## 10. Out of Scope

- Creating a full Privacy Policy page or route.
- Introducing a test framework.
- Redesigning `Tooltip`.
