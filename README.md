# REA Cloud examples

Reproduce three software investigations with small inputs and concrete checks. This public repository contains the example files. [REA Cloud](https://reacloud.app/examples/?utm_source=github&utm_medium=referral&utm_campaign=studio_examples) runs the investigations in a browser workspace with [REA, the open-source Reverse Engineer Anything toolkit](https://github.com/morluto/rea), already installed.

If you're opening your first workspace, start with the browser setup guide. [How to use REA Tools online](https://reacloud.app/guides/)

| Investigation | What you can verify |
| --- | --- |
| [Electron clipboard bridge](studio/clipboard-electron/) | Follow `notes:copy` through preload and main and identify the plain-text and HTML payloads. Compare the practice app with [REA’s published Notion Desktop study](https://rea.tools/showcase/notion/). |
| [Microsoft’s VS Code Cat Coding sample](https://github.com/microsoft/vscode-extension-samples/tree/ea85cf9019d7d777b666445e6988a712096e0cd9/webview-sample) | Follow the refactor command into the webview and explain why 41 becomes 21. |
| [Chromium request inspector](studio/chrome-requests/) | Capture a successful stock lookup and a missing item. Open the working inspector and filter the recorded HTTP 200 and 404 responses. |

[Try the interactive inspector](https://reacloud.app/examples/?utm_source=github&utm_medium=referral&utm_campaign=studio_examples#workspace-preview) · [Download the example ZIP](https://github.com/elreco/reacloud-examples/releases/download/rea-studio-v1/rea-studio-examples.zip) · [Open REA Cloud Studio](https://studio.reacloud.app/)

[![Chromium request inspector showing the recorded HTTP 200 and 404 responses](https://github.com/elreco/reacloud-examples/releases/download/rea-studio-v1/04-browser-inspector.png)](https://reacloud.app/examples/?utm_source=github&utm_medium=referral&utm_campaign=studio_examples#workspace-preview)

## Play and modify Orbite

Can you survive 30 seconds? Play this original game in your browser, then use REA to trace how a small WebAssembly module decides where the boss fires. Change one attack pattern and replay it in Studio.

[Play Orbite](https://reacloud.app/examples/?utm_source=github&utm_medium=readme&utm_campaign=orbite_demo) · [Download the project archive](https://github.com/elreco/reacloud-examples/releases/tag/orbite-v1) · [Open the example in Studio](https://studio.reacloud.app/reacloud/examples/orbite?studioLang=en&lang=en) · [Read the WebAssembly investigation](workshops/orbite-wasm/)


## More workshops

| Start with | Investigate | Build |
| --- | --- | --- |
| [GitHub Markdown](workshops/markdown/) | Why do identical headings have different links? | A live Markdown outline with clickable anchors. |
| [Git](workshops/git-ignore/) | Why is a report ignored despite an exception? | A rule inspector that shows the exact `.gitignore` line. |
| [FFmpeg](workshops/ffmpeg-silence/) | Which quiet parts are long enough to cut? | A waveform and timestamped cut list. |

The exercises use original fixture files. Run `node --test workshops/verify.mjs` with Git and Node.js. Install FFmpeg and set `VERIFY_WITH_FFMPEG=1` to cross-check the WAV results against FFmpeg itself.

## Electron checkout investigation

Add a fifth €12 item to this tiny Electron app. The order total goes from **€52.90 to €54.00**. Can you find both rules that explain the €1.10 difference?

### Run the checkout investigation in REA Cloud

1. Download this repository as a ZIP and open the sample files.
2. [Start a free REA Cloud trial](https://reacloud.app/pricing/?utm_source=github&utm_medium=referral&utm_campaign=electron-launch) and add the six app files to one project in your workspace.
3. Ask the question below.

> Use REA to inspect this Electron checkout. Why does adding a fifth €12 item increase the total by only €1.10? Follow the button from the renderer through the preload and main process. Identify the two pricing rules and cite the files that contain them.

### Verify the answer

[renderer.js](renderer.js) calls the preload bridge in [preload.cjs](preload.cjs). The request uses the `order:quote` channel. The handler in [main.cjs](main.cjs) calls [quote.cjs](quote.cjs).

| Quantity | Subtotal | Discount | Shipping | Total |
| --- | ---: | ---: | ---: | ---: |
| 4 | €48.00 | €0.00 | €4.90 | €52.90 |
| 5 | €60.00 | €6.00 | €0.00 | €54.00 |

The 10% discount starts at five items. Shipping becomes free when the subtotal reaches €60. With Node.js available, run `node --test` to verify these totals locally. The test has no package dependencies.

[REA](https://rea.tools/) is the open-source analysis engine. [REA Cloud](https://reacloud.app/) provides a hosted workspace with REA already installed.
