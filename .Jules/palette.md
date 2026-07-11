## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-05-20 - Safe Destructive Actions and Confirmation Feedback
**Learning:** For destructive actions like conversation deletion, an `AlertDialog` provides a necessary safety net against accidental clicks. Combining this with immediate success/error feedback via toast notifications significantly improves user confidence and system transparency.
**Action:** Always use `AlertDialog` for confirmation of destructive actions and provide `toast` notifications for all background operations.
