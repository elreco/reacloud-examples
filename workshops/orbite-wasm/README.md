# Read the boss patterns in Orbite's WebAssembly module

Orbite is an original 30-second browser game. Its boss fires a rotating ring, an aimed fan, and finally a staggered ring. The exercise is to recover those rules from the shipped WebAssembly module, then change one of them at the JavaScript boundary and compare the result.

[Play Orbite](https://reacloud.app/examples/) · [Get the original project archive and checksum](https://github.com/elreco/reacloud-examples/releases/tag/orbite-v1) · [Open the exercise in REA Cloud Studio](https://studio.reacloud.app/reacloud/examples/orbite?studioLang=en&lang=en)

## Inspect the release

1. Download `orbite.tar.gz` from the release and unpack it. Start in the directory containing `patterns.wasm` and `engine.mjs`.
2. With REA and its WABT adapter set up, run `rea inspect-wasm-artifact patterns.wasm --json`. The shipped module is 120 bytes, with SHA-256 `933eb9983e04232150f25644192abcda7e7c63fd5c0a6c8a070e3f79dd8388a4`.
3. Follow `loadPattern` and `step` in `engine.mjs`. The single export takes five `i32` arguments. The caller supplies `phase`, `slot`, `count`, `aim`, and `volley`. It scales the returned integer to radians before computing a projectile's velocity.

| Phase index | What the export computes before wrapping |
| --- | --- |
| 0 | `trunc(slot * 4096 / count) + volley * 149` |
| 1 | `aim + trunc(slot * 1320 / (count - 1)) - 660` |
| 2 | `trunc(slot * 4096 / count) + volley * 149 + (slot % 2) * 82` |

All three paths apply `& 4095`. One full turn is 4,096 units, and negative fan angles wrap back into the same range. The division is signed integer division. JavaScript sets projectile count, speed and timing. WebAssembly returns the heading for one projectile.

## Check the real export and try a change

Run this from the extracted game with Node.js. The first three assertions call the release's actual WebAssembly export. The final assertion checks a JavaScript wrapper that rotates only the last phase by 11.25°.

```sh
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const bytes = await readFile('patterns.wasm');
assert.equal(createHash('sha256').update(bytes).digest('hex'),
  '933eb9983e04232150f25644192abcda7e7c63fd5c0a6c8a070e3f79dd8388a4');

const { instance } = await WebAssembly.instantiate(bytes);
const heading = instance.exports.heading;
assert.equal(heading(0, 1, 8, -256, 1), 661);
assert.equal(heading(1, 0, 7, -256, 0), 3180);
assert.equal(heading(2, 1, 12, -256, 0), 423);

const variation = (phase, ...args) =>
  (heading(phase, ...args) + (phase === 2 ? 128 : 0)) & 4095;
const counts = [8, 7, 12];
assert.deepEqual(counts.map((count, phase) => variation(phase, 1, count, -256, 0)),
  [512, 3400, 551]);
console.log('Verified the shipped module and the phase-2 variation.');
JS
```

To try it in the game, change `loadPattern` in `engine.mjs` to return the same wrapper around `instance.exports.heading`, then run `node serve.mjs`. Play the baseline and the variant in separate tabs. The shifted pattern starts at the 20-second phase change. The archive is also runnable locally without a Studio account.
