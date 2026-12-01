# REA Cloud Studio investigations

| Study | Input | Result |
| --- | --- | --- |
| Notion clipboard | [Published REA study](https://rea.tools/showcase/notion/) and the [original Electron practice app](./clipboard-electron/) | Follow an exposed API through preload and main. Identify the plain-text and HTML payloads. |
| VS Code webview | [Microsoft’s Cat Coding sample](https://github.com/microsoft/vscode-extension-samples/tree/ea85cf9019d7d777b666445e6988a712096e0cd9/webview-sample) | Follow the refactor command into the webview and verify why a count of 41 becomes 21. |
| Browser requests | [A small stock-check app](./chrome-requests/) | Capture an HTTP 200 and 404 in Chromium and build a filterable inspector. |

These are three separate studies. The Notion application is described by REA’s published article. The supplied Electron exercise uses original code to demonstrate the same kind of clipboard bridge.
