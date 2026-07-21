## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-05-15 - Controlled Modals over Nested Iterations
**Learning:** Declaring interactive confirmation overlays (like Radix UI AlertDialog) inside mapped arrays is a major performance anti-pattern and can cause trigger nesting/composition glitches. A single controlled modal outside the loop managed by a state variable resolves both visual composition issues and DOM bloating.
**Action:** Always use a single state-controlled modal component placed outside mapped list loops.
