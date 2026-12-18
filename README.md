# LeExtensionTheme

**Six VS Code color themes, dark and light, in the colors of the three teams LeBron James played for: Lakers, Cavaliers and Heat.**

![Color preview of all six themes](images/preview.png)

<sub>Preview rendered from the theme files' editor, activity-bar and syntax colors (each token colored by the theme's own scope rules). Not a VS Code screenshot.</sub>

Part of the [LeExtension Bundle](https://github.com/bodlasahith/LeExtensionBundle), which also installs [LeExtension](https://github.com/bodlasahith/LeExtension), an 8-bit sprite buddy that reacts to your shortcuts.

## Themes

| Theme | Palette |
| --- | --- |
| **Lakers** / **Lakers Light** | purple and gold |
| **Cavaliers** / **Cavaliers Light** | wine, gold and navy |
| **Heat** / **Heat Light** | red, black and yellow |

In the light themes every syntax color has at least 4.5:1 contrast on the white editor background (WCAG AA for text).

## Use it

1. Install LeExtensionTheme (or the whole bundle) from the VS Code Marketplace.
2. Open the Command Palette (`Cmd+Shift+P` / `Ctrl+Shift+P`), run **Preferences: Color Theme** (or press `Ctrl+K Ctrl+T`), and pick a team.

## Develop

Open this folder in VS Code and press `F5` to launch an Extension Development Host with the themes available. Theme files live in `themes/`. `npm run check` parses every theme and fails if a light theme's syntax color drops below 4.5:1 contrast (dark-theme issues are printed as warnings).

## License

MIT
