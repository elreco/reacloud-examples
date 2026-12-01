# Build a browser-request inspector

Start `node server.mjs` and open `http://127.0.0.1:4330/` inside the workspace. Ask REA’s browser scenario tool to record what happens when you click each of the two buttons. Wait for `#result[data-ready]` and capture the network events and the final text.

The current product returns HTTP 200 and shows “7 items in stock”. The archived product returns HTTP 404 and shows “Product archived”. `capture.json` contains those two verified results in a compact format.

Build a new view that lists the captured requests and filters failed ones. The example solution is served at `/inspector`. Its filter should narrow two rows to the 404. In REA Cloud, open the HTTP preview link from the conversation.
