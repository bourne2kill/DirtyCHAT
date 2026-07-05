## 2025-05-14 - Redundant Tooltips Prevention
**Learning:** When introducing Radix UI tooltips to components that previously used the native HTML 'title' attribute, the native attribute must be removed to prevent double-tooltips (one from the browser, one from the UI library).
**Action:** Always scan for and remove 'title' attributes when wrapping icon-only buttons in the custom Tooltip component.

## 2025-05-14 - React State Update During Render Prevention
**Learning:** Updating state directly in the component body (e.g., `if (data && state.length === 0) setState(data)`) causes "Too many re-renders" in React.
**Action:** Always wrap state updates based on query data in `useEffect` hooks to ensure they happen after the render phase.
