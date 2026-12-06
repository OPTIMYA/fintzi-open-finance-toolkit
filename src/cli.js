import { readFile, writeFile } from 'node:fs/promises';
import { transform } from './core.js';

try {
  const [input, output, extra] = process.argv.slice(2);
  if (!input || !output || extra) throw new Error('Usage / Uso: node src/cli.js <input> <output>');
  const result = transform(await readFile(input, 'utf8'));
  await writeFile(output, result, { encoding: 'utf8', flag: 'wx' });
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
