import { writeFileSync } from 'node:fs';

const rate = 8000;
const samples = rate * 3.2;
const wav = Buffer.alloc(44 + samples * 2);
wav.write('RIFF', 0);
wav.writeUInt32LE(wav.length - 8, 4);
wav.write('WAVEfmt ', 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(rate, 24);
wav.writeUInt32LE(rate * 2, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write('data', 36);
wav.writeUInt32LE(samples * 2, 40);
const pauses = [[5200, 10800], [13600, 14400], [16400, 21600]];
for (let index = 0; index < samples; index++) {
  const silence = pauses.some(([start, end]) => index >= start && index < end);
  const sample = silence ? 0 : (index % 26 < 13 ? 8000 : -8000);
  wav.writeInt16LE(sample, 44 + 2 * index);
}
writeFileSync(new URL('./sample.wav', import.meta.url), wav);
