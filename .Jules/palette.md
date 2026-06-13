## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2026-06-13 - Nesting Tooltips and AlertDialogs
**Learning:** When a button needs both a tooltip and a confirmation dialog, the correct nesting order for Radix-based components is `AlertDialog` > `Tooltip` > `TooltipTrigger asChild` > `AlertDialogTrigger asChild` > `button`. This ensures both components' triggers receive the necessary props and events without conflict.
**Action:** Use this nesting pattern when adding confirmation dialogs to icon-only buttons that already have or need tooltips.
