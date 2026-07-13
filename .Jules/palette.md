## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-05-22 - Propagation in Nested Interactive Elements
**Learning:** When placing interactive elements (like buttons or AlertDialog triggers) inside a container that has its own click/keyboard handlers (e.g., a list item row), it is critical to use `e.stopPropagation()` on both `onClick` and `onKeyDown` of the child elements to prevent triggering the parent's logic.
**Action:** Always add `e.stopPropagation()` to both click and keyboard event handlers for nested action buttons. For `AlertDialog`, also apply this to the content/overlay to prevent event bubbling through portals in React.
