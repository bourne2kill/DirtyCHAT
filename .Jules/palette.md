## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-06-24 - Nested Keyboard Navigation Propagation
**Learning:** When implementing keyboard navigation on container elements using `role="button"`, nested interactive elements must call `e.stopPropagation()` in both `onClick` AND `onKeyDown` handlers. If omitted in `onKeyDown`, pressing Enter/Space on a sub-button will also trigger the parent's action.
**Action:** Always pair `e.stopPropagation()` in both click and keydown handlers for nested interactive components.
