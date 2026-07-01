## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-07-01 - Accessible Hover Actions in Lists
**Learning:** For actions hidden behind hover (using `group-hover`), accessibility for keyboard users is lost unless `group-focus-within` and `focus-visible` are also used to reveal the actions when the list item or the action itself receives focus.
**Action:** When using `group` for hover-triggered child elements, always include `group-focus-within:opacity-100` and `focus-visible:opacity-100` on the children.

## 2025-07-01 - Keyboard Navigation in Complex List Items
**Learning:** When a list item has `role="button"` for primary action (navigation/selection) and also contains sub-actions (Archive/Delete), `e.stopPropagation()` must be called in both `onClick` AND `onKeyDown` handlers of the sub-actions to prevent triggering the primary action.
**Action:** Always intercept keyboard events in nested interactive elements within a `role="button"` container.
