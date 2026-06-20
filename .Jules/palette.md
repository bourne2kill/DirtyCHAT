## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-06-12 - Keyboard Accessibility for Hover-Actions
**Learning:** Hiding list action buttons with 'opacity-0' improves visual clarity but breaks keyboard discoverability. Using 'group-focus-within:opacity-100' and 'focus-visible:opacity-100' ensures these actions are reachable and visible to keyboard users. Nested interactive elements must use 'e.stopPropagation()' on both 'onClick' and 'onKeyDown' to prevent parent activation.
**Action:** Always combine 'group-hover' with focus-aware visibility classes and ensure event propagation is blocked on child action triggers.
