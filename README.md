# ASCII Art Editor (vscode-extension-ascii-sketch)

An extension to easily create and edit ASCII art within Visual Studio Code.

## Features

This extension provides tools to help you work with `.ascii` files natively within the VS Code editor, taking advantage of its powerful features while providing specialized ASCII art capabilities.

* **Dedicated Language Support**: Provides automatic configuration for `.ascii` files, ensuring a monospace font and customized cursor behavior (block cursor in Overtype mode) for optimal ASCII drawing.
* **Canvas Generation (`ASCII Art: Create Canvas`)**: Instantly creates a new untitled `ascii-art` file pre-filled with an 80x20 grid of spaces, providing a blank canvas ready for your art.
* **Smart Box Generation (`ASCII Art: Generate Box`)**: Select a rectangular area (using `Shift+Alt+Drag` or multiple cursors) and run this command to instantly draw a box using ASCII characters (`+`, `-`, `|`) around your selection.
* **Box Alignment (`ASCII Art: Align Box`)**: If you type full-width characters (like Japanese or emoji) inside a box, the vertical borders might visually misalign due to varying character widths. Run this command to calculate East Asian Widths and perfectly realign the right side of the box.

## Requirements

No special requirements. The extension relies solely on the built-in VS Code editor.

## Extension Settings

This extension automatically contributes the following default settings when editing `.ascii` files:
```json
"[ascii-art]": {
    "editor.cursorStyle": "line",
    "editor.overtypeCursorStyle": "block"
}
```

## Known Issues

* **Overtype Mode Limitations**: VS Code 1.96 and newer support overtype mode. If needed, press `Insert` to switch modes; the cursor is a block (`█`) when overtype is active. Older supported versions still provide the ASCII editing commands without overtype.
* IME (Input Method Editor) interactions are handled gracefully by delegating text input entirely to VS Code, but this means real-time box realignment during typing is not supported. Use the `Align Box` command after typing.

## Dependency maintenance

Dependabot checks npm dependencies and GitHub Actions weekly. Regular npm version updates exclude major releases; security updates may still require a major update and should be reviewed separately. Enable the dependency graph, Dependabot alerts, and Dependabot security updates in the repository's security settings to receive vulnerability alerts and security-fix pull requests. Dependabot configuration alone does not enable these settings.

Pull requests run unit tests, VSIX packaging, and an isolated extension-host smoke test on Windows and Linux. The smoke test runs on VS Code 1.90.0 (the minimum supported version) and current stable. To run it locally, use Node.js 24, then run `npm ci`, `npm run compile`, and `npm run test:integration` (use `xvfb-run -a npm run test:integration` on headless Linux). Set `VSCODE_VERSION` to test a specific build. Review dependency updates and their CI results before merging; nothing merges automatically.

## Publishing

Run **Publish VSIX** manually to run CI and download the `extension-vsix` Actions artifact without publishing. Publishing a non-prerelease GitHub Release runs the same CI checks, attaches `extension.vsix` to the release, and sends that same package to the VS Code Marketplace. The release tag must match the `package.json` version, optionally prefixed with `v` (for example, `v0.0.1`). A version mismatch or failed check prevents publishing; GitHub prereleases do not publish.

Create a [Trusted Publishing](https://code.visualstudio.com/api/working-with-extensions/publishing-extension#secure-automated-publishing-to-visual-studio-marketplace) policy in the Marketplace before the first release:

| Policy field | Value |
|---|---|
| Publisher | `akiega` |
| GitHub owner | `ega-org` |
| Repository | `vscode-extension-ascii-sketch` |
| Workflow filename | `publish.yml` |
| Environment | Leave blank |

The workflow authenticates with GitHub Actions OIDC; no PAT secret is needed.

## Release Notes

### 0.0.1
Initial release with foundational features:
* Canvas creation
* Box outline generation from multi-cursor selection
* Box alignment function based on East Asian character width
