# Technical Specification --- Issue #9

## 1. Issue Overview

| Field | Value |
| --- | --- |
| Title | Inside the footer, when user hovers on "Contact Us" not text being displayed |
| Description | Hovering the footer "Contact Us" link shows no help text. The link goes to the Contact page, where users message the admin about a problem. Help text should appear on hover. |
| Labels | None |
| State | CLOSED (fixed by the Claude bot on branch `claude/issue-9-20261127-1500`, merged in PR #10) |
| Priority | Low |

## 2. Problem Analysis

- Before the fix, "Contact Us" in `src/components/Footer.jsx` was a bare `<Link to="/contact">`.
  The Privacy Policy, Terms of Service and Cookie Policy links were already wrapped in the shared `Tooltip` component (`src/components/Tooltip.jsx`). Contact Us was the only footer link without help text.
- The issue has no reproduction beyond the screenshot and the description. The maintainer's comment asked Claude to fix it.
- The bot's comment says it could not run `npm run lint` or check the tooltip visually, because dependencies were not installed in its environment. The fix is **unverified by lint or by eye**.

Current repo state (verified): `Footer.jsx` lines ~188-201 wrap the link in `<Tooltip id="contact-us-tooltip" title="Contact Us" text="Facing a problem? ...">`. The link has `aria-describedby="contact-us-tooltip"`. The fix is present.

## 3. Proposed Solution

No further code change is needed. The remaining work is verification:

- `Tooltip` reveals on `group-hover/tooltip` and `group-focus-within/tooltip`, so hover and keyboard focus are both covered.
- The tooltip uses `align="center"` (default). Contact Us is the last link in its row, so check that the 256px (`w-64`) box is not clipped at narrow widths.
- Trade-off: reusing `Tooltip` is the smallest change and follows the existing pattern. A new component or a native `title` attribute would be inconsistent.

## 4. Step-by-Step Implementation

1. Confirm the fix is on the working branch --- `Footer.jsx` contains `contact-us-tooltip` (already true).
2. Run `npm run lint` --- the bot never ran it.
3. Run `npm run dev` and check the tooltip visually (see Manual Checks).
4. If clipping appears on mobile, adjust `align` or the width on that one instance. Do not change the shared component unless other tooltips are affected.

## 5. Verification Strategy

### Unit Tests

- The repo has no test runner configured (`package.json` has no vitest/jest). Adding one is out of scope.
- If one is added later: render `<Footer />` in a `MemoryRouter` → "Contact Us" link has `aria-describedby="contact-us-tooltip"` and an element with `role="tooltip"` and that id contains the help text.

### Integration Tests

- None applicable (no test infrastructure).

### Manual Checks

- Hover "Contact Us" on desktop → the tooltip shows the title and "Facing a problem? Click here to send a message to our admin team..." text.
- Tab to the link with the keyboard → the tooltip appears on focus.
- Move the pointer from the link onto the tooltip → it stays open (the `pb-3` bridge).
- Click the link → navigates to `/contact`.
- Check at ~320px and ~768px widths → the tooltip is not clipped by the viewport.
- Toggle dark and light theme → the tooltip stays legible. Tooltip colours are fixed dark (`bg-gray-800`) and the footer is dark in both themes.

## 6. Files to Modify

| File Path | Nature of Change |
| --- | --- |
| `src/components/Footer.jsx` | None expected (fix already applied). Possible `align` tweak only if clipping is found. |

## 7. New Files to Create

| File Path | Purpose |
| --- | --- |
| None | --- |

## 8. Existing Utilities to Leverage

| Utility | Benefit |
| --- | --- |
| `Tooltip` (`src/components/Tooltip.jsx`) | Hover and focus reveal, ARIA `role="tooltip"`, `align` option. |
| Existing footer tooltip usages | Pattern for `id`, `title`, `text`, `aria-describedby`. |

## 9. Acceptance Criteria

- Hovering or focusing "Contact Us" shows help text explaining it leads to a message form for the admin.
- The link still navigates to `/contact`.
- `npm run lint` passes.
- No regressions to the other footer tooltips.
- Tests: none added (no test runner in repo).

## 10. Out of Scope

- Introducing a test framework.
- Redesigning `Tooltip` or the footer layout.
- Changing the Contact page content or behavior.
