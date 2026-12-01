# Trace an Electron clipboard action

Give REA this directory. Follow the Copy note button in `renderer.js` through the `notes:copy` channel in `preload.cjs` to the `clipboard.write` call in `main.cjs`. Show the exact lines that identify the plain-text and HTML formats.

The [Notion case study](https://rea.tools/showcase/notion/) traces the related operation in a documented version of Notion Desktop. This practice app contains original code and is small enough to inspect without running Electron.
