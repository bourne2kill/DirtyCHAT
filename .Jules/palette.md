## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-06-30 - AlertDialog Event Propagation in Clickable Lists
**Learning:** When using an `AlertDialog` (or any Radix-based portal component) inside a clickable parent container (like a list item with its own `onClick`), `e.stopPropagation()` must be explicitly called on the `AlertDialogTrigger` to prevent the parent's action from triggering when the modal is opened. Additionally, the same should be done on the action buttons inside the dialog if they are technically nested within the same event bubble tree.
**Action:** Always wrap destructive sidebar actions in `AlertDialog` for safety, and ensure all trigger/action components stop event propagation to avoid unintended parent interactions.
