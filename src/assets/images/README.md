# Profile & Campus Images

Place your image files in this folder (`src/assets/images/`):

- **`suraj-profile.jpg`** — Your profile photo displayed inside the circular avatar in the Hero section.
  - The `ProfileAvatar` component automatically detects `suraj-profile.jpg` (or `.jpeg`, `.png`, `.webp`) via Vite's `import.meta.glob`.
  - If you remove or rename this file, the avatar automatically falls back to the circular **"SK"** initials placeholder.
  - Recommended aspect ratio: square or portrait (400×400 px or larger).

- **`gift-autonomous.jpg`** — Campus photo displayed on the GIFT Autonomous College education card.
  - Removing this file safely hides the image without breaking the layout.
