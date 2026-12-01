# REA Cloud investigations

Explore three common software behaviors and build a small tool of your own around what you find.

| Start with | Investigate | Build |
| --- | --- | --- |
| [GitHub Markdown](workshops/markdown/) | Why do identical headings have different links? | A live Markdown outline with clickable anchors. |
| [Git](workshops/git-ignore/) | Why is a report ignored despite an exception? | A rule inspector that shows the exact `.gitignore` line. |
| [FFmpeg](workshops/ffmpeg-silence/) | Which quiet parts are long enough to cut? | A waveform and timestamped cut list. |

Use the [interactive gallery](https://reacloud.app/examples/#workspace-preview) and the [suggestions in Studio](https://studio.reacloud.app/) to start. The exercises use original fixture files. Run `node --test workshops/verify.mjs` with Git and Node.js. Install FFmpeg and set `VERIFY_WITH_FFMPEG=1` to cross-check the WAV results against FFmpeg itself.

## Earlier Electron checkout investigation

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
