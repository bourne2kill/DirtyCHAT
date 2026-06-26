## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-06-15 - Recharts Tooltip Naming Collision
**Learning:** When using both Radix UI Tooltips (for accessibility) and Recharts in the same component, a naming collision occurs. The Recharts Tooltip must be renamed to `RechartsTooltip` during import to allow both to coexist.
**Action:** Import Recharts Tooltip as `RechartsTooltip` in any page that requires both accessible UI tooltips and data visualizations.
