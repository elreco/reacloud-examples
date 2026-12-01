export function detectSilence(buffer, { threshold = -40, minimumSeconds = 0.4 } = {}) {
  const wav = new DataView(buffer.buffer ?? buffer, buffer.byteOffset ?? 0, buffer.byteLength);
  const tag = offset => String.fromCharCode(...new Uint8Array(wav.buffer, wav.byteOffset + offset, 4));
  if (wav.byteLength < 44 || tag(0) !== 'RIFF' || tag(8) !== 'WAVE') throw new TypeError('Expected a RIFF WAV file.');
  let rate;
  let data;
  for (let offset = 12; offset + 8 <= wav.byteLength;) {
    const size = wav.getUint32(offset + 4, true);
    const start = offset + 8;
    if (start + size > wav.byteLength) throw new TypeError('Truncated WAV chunk.');
    if (tag(offset) === 'fmt ' && size >= 16) {
      if (wav.getUint16(start, true) !== 1 || wav.getUint16(start + 2, true) !== 1 || wav.getUint16(start + 14, true) !== 16) {
        throw new TypeError('Expected mono 16-bit PCM.');
      }
      rate = wav.getUint32(start + 4, true);
    }
    if (tag(offset) === 'data') data = { start, samples: Math.floor(size / 2) };
    offset = start + size + size % 2;
  }
  if (!rate || !data) throw new TypeError('WAV has no readable PCM samples.');
  const limit = 32768 * 10 ** (threshold / 20);
  const minimum = Math.ceil(minimumSeconds * rate);
  const ranges = [];
  let from;
  for (let index = 0; index <= data.samples; index++) {
    const silent = index < data.samples && Math.abs(wav.getInt16(data.start + index * 2, true)) <= limit;
    if (silent) {
      from ??= index;
    } else if (from !== undefined) {
      if (index - from >= minimum) ranges.push([from / rate, index / rate]);
      from = undefined;
    }
  }
  return ranges;
}
