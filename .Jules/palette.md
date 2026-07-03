## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-05-15 - Nested Action Accessibility
**Learning:** When nesting `<button>` elements inside a container with its own click handler (like a list item), use `e.stopPropagation()` in both `onClick` and `onKeyDown`. Avoid manually calling the action handler in `onKeyDown` for Enter/Space, as browsers natively trigger `onClick` for these keys on button elements.
**Action:** Use `onKeyDown={(e) => e.stopPropagation()}` on nested buttons to prevent parent activation without causing double-execution.

## 2025-05-15 - Radix UI Wrapper Order
**Learning:** To combine `Tooltip` and `AlertDialog` on a single trigger, the correct nesting order is `AlertDialog` -> `Tooltip` -> `TooltipTrigger` -> `AlertDialogTrigger` -> `button`. Ensure `asChild` is used on all triggers to avoid rendering extra DOM nodes that can break layouts or accessibility.
**Action:** Follow the verified nesting order for complex triggers to ensure both tooltip and dialog work as expected.
