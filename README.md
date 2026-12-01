# Trace an Electron checkout with REA Cloud

Add a fifth €12 item to this tiny Electron app. The order total goes from **€52.90 to €54.00**. Can you find both rules that explain the €1.10 difference?

[Try the interactive demo in your browser](https://reacloud.app/examples/?utm_source=github&utm_medium=referral&utm_campaign=electron-launch#workspace-preview). The public demo opens without an account.

## Run the investigation in REA Cloud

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
