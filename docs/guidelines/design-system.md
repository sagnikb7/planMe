# Styling conventions

Use the [Ember design guide](../../design.md) for layout and interaction rules. The values in [design-system.css](../../client/src/styles/design-system.css) are the source of truth for type, surfaces, color, spacing, radius, and layers.

Use Tailwind utilities for composition and co-located CSS for reusable component styling or rich document content. Reuse the primitives in `client/src/components/ui/` and shared classes such as `surface-card`, `tag-chip`, and `feedback-error`. Import the stylesheet directly when a page reuses a class without importing its component.

Verify changes in both themes and at a narrow phone width. Include keyboard focus and touch behavior when changing interactions.
