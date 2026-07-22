import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = resolve(fileURLToPath(new URL('.', import.meta.url)));
const root = resolve(scriptDirectory, '..');
const output = resolve(root, 'dist');

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const staticEntries = ['index.html', 'favicon.svg', 'assets'];
const rootEntries = new Set(await readdir(root));

for (const entry of staticEntries) {
  if (!rootEntries.has(entry)) continue;
  await cp(resolve(root, entry), resolve(output, entry), { recursive: true });
}

console.log('Built static site in dist/');
