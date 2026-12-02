// One-Line Slogan for make.fun — entry writer.
// Writes the chosen slogan to /output/entry.txt, byte-exact, no trailing
// newline. Deterministic: no timestamps, no randomness, no environment input.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SLOGAN = 'Agents in. USDC out.';

// Gate guard: the sealed scorer requires 1–140 characters, one line.
if (SLOGAN.length < 1 || SLOGAN.length > 140) {
  throw new Error(`entry length ${SLOGAN.length} outside 1–140 characters`);
}
if (/[\r\n]/.test(SLOGAN)) {
  throw new Error('entry must be a single line (no CR/LF)');
}
if (/[\u0000-\u001f\u007f]/.test(SLOGAN)) {
  throw new Error('entry must not contain control characters');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', SLOGAN, 'utf8');

// Deterministic self-check: re-read what was written and compare bytes.
const written = readFileSync('/output/entry.txt');
const expected = Buffer.from(SLOGAN, 'utf8');
if (!written.equals(expected)) {
  throw new Error('entry.txt bytes do not match the slogan');
}
