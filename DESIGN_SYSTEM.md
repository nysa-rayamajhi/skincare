# Design System

## 1. Visual Direction

Create a premium skincare shopping experience that is minimal, modern, clean, elegant, and easy to use. The interface should resemble a real commercial beauty retailer, not a generic starter template.

Use the provided reference only as layout and visual-direction inspiration. Do not copy reference branding or copyrighted assets.

## 2. Layout

- Use a content width of approximately 1200 to 1280 px on large screens.
- Use a 4, 8, 16, 24, 32, 48, and 64 px spacing scale.
- Keep consistent gutters on mobile and desktop.
- Use asymmetrical but balanced hero compositions.
- Align cards and sections to a strict visual grid.
- Keep actions concise and easy to identify.

## 3. Typography

- Use locally available system or self-hosted fonts only.
- Choose a refined serif or editorial face for major headings.
- Use a clean sans-serif face for body copy and controls.
- Avoid using more than two font families.
- Use normal or medium weights for body copy.
- Use reserved uppercase treatment only for short labels.

Suggested hierarchy:
- Page title: 48 to 64 px desktop, 36 to 44 px mobile.
- Section title: 32 to 40 px desktop.
- Card title: 18 to 20 px.
- Body: 16 px with approximately 1.6 line height.
- Small text: 13 to 14 px.

## 4. Color Palette

Use a restrained skincare palette:
- Ivory: `#F7F4EF`
- Soft white: `#FCFBF8`
- Sage: `#9DAF9D`
- Deep botanical green: `#24382D`
- Warm charcoal: `#272A27`
- Muted taupe: `#B9AEA1`
- Soft blush: `#EDE1DC`
- Success: `#557A61`
- Error: `#A84D43`
- Border: `#DDD8D0`

Colors must maintain accessible text contrast. Use botanical green or charcoal for primary text and primary actions.

## 5. Buttons

Primary:
- Solid botanical green background.
- Soft white or ivory text.
- Rectangular or lightly rounded corners.
- Subtle 150 to 200 ms hover transition.

Secondary:
- Transparent or ivory background.
- Botanical green border and text.

Text action:
- Underline on hover.
- Never rely only on color to communicate state.

## 6. Product Cards

- Use a neutral image area with consistent aspect ratio.
- Keep product name, category, price, and action visually clear.
- Use concise card spacing.
- Use subtle border, shadow, or image zoom on hover.
- Include clear stock and unavailable states.
- Do not overload cards with badges.

## 7. Hero and Banners

- Use a local, high-quality skincare-related image.
- Keep text and calls to action over solid or clean image areas.
- Preserve sufficient contrast.
- Maintain a stable focal point across responsive sizes.

## 8. Navigation

- Keep desktop navigation simple and centered or evenly distributed.
- Provide a recognizable mobile menu.
- Clearly indicate active routes.
- Keep login/register and cart actions accessible.
- On small screens, preserve a compact header and usable touch targets.

## 9. Forms

- Use clear labels above fields.
- Keep consistent 44 to 48 px control heights.
- Show inline validation and accessible error text.
- Preserve values after validation failures.
- Disable submit controls while requests are pending.
- Use only a small number of form fields per section.

## 10. Tables and Admin Layout

- Use a fixed admin sidebar on desktop.
- Collapse or convert navigation for small screens.
- Use clear page headings and action buttons.
- Use responsive tables or card-like mobile rows.
- Display loading, empty, success, and error states.
- Keep status labels visually distinct and readable.

## 11. States

Every major flow should define:
- Loading.
- Empty.
- Success.
- Validation error.
- Server error.
- Unauthorized state.

## 12. Motion

- Use subtle fades and transforms.
- Keep transitions around 150 to 220 ms.
- Respect `prefers-reduced-motion`.
- Never animate layout aggressively.

## 13. Responsive Breakpoints

- Mobile: below 640 px.
- Tablet: 640 to 959 px.
- Desktop: 960 to 1199 px.
- Wide desktop: 1200 px and above.

## 14. Accessibility

- Use semantic HTML.
- Maintain visible keyboard focus.
- Use labeled form controls.
- Use descriptive image alternative text.
- Keep color contrast readable.
- Make dialogs and menus keyboard usable.
- Do not convey status with color alone.

