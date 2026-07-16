## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-05-20 - Safe Component Nesting for Destructive Actions
**Learning:** When nesting `Tooltip` and `AlertDialog` in a clickable list item, the verified wrapper order for triggers is `AlertDialog` -> `Tooltip` -> `TooltipTrigger` -> `AlertDialogTrigger` -> `Trigger Element`. This ensures the tooltip doesn't interfere with the dialog's accessibility and that `e.stopPropagation()` can be applied effectively.
**Action:** Use this nesting pattern for all action buttons in list items to maintain consistent accessibility and prevent bubbling.
