## 2025-05-14 - Redundant Tooltips Prevention

**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-07-20 - Non-Clipping Sidebar Dropdowns

**Learning:** Standard sidebar panels are often styled with `overflow-y-auto` or `overflow-hidden`. Any nested absolute-positioned dropdowns or panels (like a Notification Center) will be cut off or clip when extending beyond the sidebar's width.
**Action:** Restructure the layout by keeping the sidebar container non-scrollable and overflow-visible, and only wrap scrollable sections (like list items) in an inner `flex-1 overflow-y-auto` container.
