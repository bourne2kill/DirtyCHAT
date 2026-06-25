## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-06-15 - Inset Focus Rings for Dense Lists
**Learning:** For dense lists where items use `role="button"`, `focus-visible:ring-inset` is the preferred focus style to prevent the ring from overlapping with adjacent item borders or causing layout shifts.
**Action:** Use `ring-inset` for focus indicators on list items that are positioned closely together.
