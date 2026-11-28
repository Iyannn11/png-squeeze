// main.ts — entrypoint: read every instance under MAKEFUN_INPUT_DIR, squeeze each
// screenshot losslessly into its smallest PNG, and write it under MAKEFUN_OUTPUT_DIR.
// Node 22, stdlib only. Reads input only from MAKEFUN_INPUT_DIR (default /input),
// writes output only to MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { decodePng } from './png.ts';
import { squeeze } from './squeeze.ts';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const id of readdirSync(I).sort()) {
  // Answer only real instance directories; ignore stray files in the input dir.
  if (!statSync(join(I, id)).isDirectory()) continue;
  const image = decodePng(new Uint8Array(readFileSync(join(I, id, 'image.png'))));
  if (!image.ok) throw new Error(`${id}/image.png: ${image.why}`);
  const result = squeeze(image.rgba, image.width, image.height);
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'image.png'), result.png);
}
