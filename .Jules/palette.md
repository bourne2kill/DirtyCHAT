## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-06-15 - Trigger Nesting for Tooltips and Dialogs
**Learning:** When adding a Tooltip to an AlertDialogTrigger (or any other Radix-based trigger), the Tooltip must be nested inside the AlertDialog. The correct order is AlertDialog > Tooltip > TooltipTrigger > AlertDialogTrigger > button. This ensures that both the tooltip and the dialog function correctly without conflict.
**Action:** Use the pattern AlertDialog > Tooltip > TooltipTrigger > AlertDialogTrigger when both confirmation and description are needed for an action.
