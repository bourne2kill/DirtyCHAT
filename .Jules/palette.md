## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-05-20 - Nested Key-Navigation Event Propagation
**Learning:** Keyboard navigation support on list elements (`role="button"`, `tabIndex={0}`, `onKeyDown`) that contain nested interactive buttons (e.g., action buttons) must explicitly prevent keydown event propagation (`e.stopPropagation()`) in the nested buttons. Without this, activating a nested button with keyboard triggers (Space or Enter) will bubble up and activate the parent list element, causing unintended UI/router state switches.
**Action:** Always intercept `onKeyDown` and call `e.stopPropagation()` when nesting interactive buttons inside key-navigable container items.
