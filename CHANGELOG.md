# Change Log

## [0.0.2] - unreleased

- Fixed theme files' internal `name` (Heat, Heat Light and Cavaliers Light all said "Cavaliers").
- Theme files are now strict JSON (removed trailing commas).
- Marketplace metadata: publisher, description, icon, repository, keywords.
- README: pitch line, color preview, theme table.
- Light themes are readable: most syntax colors were the dark Material palette (pale yellow, mint, light blue) at 1.0–2.9:1 contrast on white. Each failing color is now darkened along its own hue to at least 4.5:1, and white-on-white colors (Markdown text, regex, color literals) use the editor foreground.
- Lakers Light has the full 60 token rules like the other themes (it had 9, so Markdown, JSON keys, CSS, decorators etc. fell back to defaults).
- `npm run check`: JSON + contrast check for every theme.

## [0.0.1]

- Initial release
