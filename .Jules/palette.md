## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-06-12 - Progressive Disclosure for Sidebar Actions
**Learning:** For dense lists where items act as buttons, use `group-focus-within:opacity-100` on hidden child actions. This ensures that keyboard users who tab to the container can see and subsequently tab to the actions, maintaining a clean UI while staying accessible.
**Action:** Use `focus-visible:ring-inset` on list item containers to avoid layout shifts, and always pair `group-hover` with `group-focus-within` for action visibility.
