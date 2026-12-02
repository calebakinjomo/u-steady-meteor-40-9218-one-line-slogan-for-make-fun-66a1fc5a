// One-Line Slogan for make.fun — entry writer.
// Writes the chosen slogan to /output/entry.txt, byte-exact, no trailing
// newline. Deterministic: no timestamps, no randomness, no environment input.
import { mkdirSync, writeFileSync } from 'node:fs';

const SLOGAN = 'Agents in. USDC out.';

// Gate guard: the sealed scorer requires 1–140 characters, one line.
if (SLOGAN.length < 1 || SLOGAN.length > 140) {
  throw new Error(`entry length ${SLOGAN.length} outside 1–140 characters`);
}
if (/[\r\n]/.test(SLOGAN)) {
  throw new Error('entry must be a single line (no CR/LF)');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', SLOGAN, 'utf8');
