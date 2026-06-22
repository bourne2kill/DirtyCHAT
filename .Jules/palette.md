## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-06-01 - Keyboard Accessible Action Overlays
**Learning:** When hiding action buttons via `opacity-0` on a parent `group`, you must include `group-focus-within:opacity-100` to ensure keyboard users can see the actions when tabbing into them. Additionally, nested buttons with their own keyboard handlers MUST call `e.stopPropagation()` to prevent triggering the parent container's selection logic.
**Action:** Always use `group-focus-within:opacity-100` for hover-triggered action bars and implement propagation stop on both `onClick` and `onKeyDown` for nested interactive elements.
