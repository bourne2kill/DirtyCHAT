## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-05-14 - Nested Tooltip and AlertDialog Triggers
**Learning:** When nesting Radix UI/Shadcn components like `Tooltip` and `AlertDialog`, the verified wrapper order for triggers to ensure both work correctly is `AlertDialog` -> `Tooltip` -> `TooltipTrigger` -> `AlertDialogTrigger` -> `Trigger Element`.
**Action:** Use `asChild` on both triggers and follow this hierarchy when adding tooltips to confirmation-gated actions.
