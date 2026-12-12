// Tiny WAV maker for tests: mono, 16-bit PCM. The FIRST sample carries a "voice id" that the fake engine reads.
export function makeWav({ seconds = 6, rate = 24000, voice = 1000, channels = 1, bits = 16 } = {}) {
  const n = Math.round(seconds * rate), bytes = bits / 8, data = Buffer.alloc(n * channels * bytes);
  if (bits === 16) for (let i = 0; i < n; i++) data.writeInt16LE(i === 0 ? voice : Math.round(3000 * Math.sin((2 * Math.PI * 220 * i) / rate)), i * 2 * channels);
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20); h.writeUInt16LE(channels, 22); h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * channels * bytes, 28); h.writeUInt16LE(channels * bytes, 32); h.writeUInt16LE(bits, 34);
  h.write('data', 36); h.writeUInt32LE(data.length, 40);
  return Buffer.concat([h, data]);
}
export const firstSample = (buf) => buf.readInt16LE(44);
