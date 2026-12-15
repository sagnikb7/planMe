# Ember design system

Ember uses Geist in the workspace, neutral surfaces, and one amber accent. The public landing headline uses Georgia. Let spacing, type, and surface changes establish hierarchy. Reserve amber for creative actions, selected icons, focus, tags, and meaningful status.

## Sources

- [Tokens and shared surfaces](client/src/styles/design-system.css)
- [UI primitives](client/src/components/ui)
- [Live showcase implementation](client/src/pages/DesignSystem.jsx), available at `/design-system`
- [Styling conventions](docs/guidelines/design-system.md)

## Layout

- The app shell fills the viewport. Use page-level reading widths for forms, account pages, and long text.
- Phones use bottom navigation with safe-area clearance. Portrait tablets use a compact labeled sidebar. Wider desktops use the full sidebar.
- The Ideas toolbar wraps by available content width, and the card grid adds columns as space opens up. Keep card actions at the top right and give titles room to wrap.
- Keep the editor and form actions reachable on short screens. Check long titles, tags, URLs, and both selected views at narrow widths.

## Interaction

- Use `Button` variants consistently. `spark` marks a primary creative action, `default` a standard submission, and `ghost-danger` an inline destructive action.
- Use muted surface fills for hover and selection. Give keyboard focus its own visible outline.
- Keep floating menus within the viewport and restore focus when closing by keyboard.
- Use shared confirmations for permanent actions. Supply accessible names for icon controls and expose visible selection state to assistive technology.
- Check dark and light themes, keyboard navigation, touch targets, and reduced motion. Evaluate text against its actual background and inherit semantic colors from tokens.
