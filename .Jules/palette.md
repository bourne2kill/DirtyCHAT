## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-06-24 - Keyboard Navigation for Nested Interactive Elements
**Learning:** When implementing keyboard navigation on container elements using `role="button"`, nested interactive elements must call `e.stopPropagation()` in both `onClick` and `onKeyDown` handlers to prevent event bubbling and unintended triggers. Focus styles like `focus-visible:ring-inset` are preferred for list items to avoid layout shifts or overlapping with borders.
**Action:** Always include `e.stopPropagation()` in all event handlers for buttons nested within a keyboard-navigable container, and use inset rings for focus states in dense lists.

## 2025-06-24 - Consistent Icon Sizing for Small Actions
**Learning:** For small icon-only buttons in sidebars or dense lists, `w-3.5 h-3.5` icons provide better visual balance and readability than `w-3` while remaining compact.
**Action:** Use `w-3.5 h-3.5` as the standard size for secondary action icons in sidebars.
