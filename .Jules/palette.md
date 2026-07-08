## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-05-15 - Nested Radix Component Order
**Learning:** When nesting `Tooltip` and `AlertDialog` on the same trigger, the correct order to ensure both work correctly is `AlertDialog` -> `Tooltip` -> `TooltipTrigger` -> `AlertDialogTrigger` -> `button`.
**Action:** Follow this nesting order and use `asChild` on all triggers to maintain semantic HTML and proper event propagation.
