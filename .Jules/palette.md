## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-05-15 - Nested Interactive Elements Accessibility
**Learning:** When adding keyboard navigation to a list item that contains action buttons, ensure buttons call `e.stopPropagation()` on `onKeyDown` to prevent the parent container's keyboard handler from triggering simultaneously with the button's action.
**Action:** Always add `onKeyDown={(e) => e.stopPropagation()}` to child interactive elements within a keyboard-navigable container.
