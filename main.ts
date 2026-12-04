// Deliver the prepared Friday Herald front page without changing its bytes.
// Its seven stories cover Huang's Senate grilling, Trump's 63 pardons and
// commutations, the Houthi attack killing Syria's naval chief, the UAE leaving
// the Sudan Quad, Turkey's earthquake, the UN's $2.8 billion hunger appeal,
// and India's passage of the Delimitation Bill.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
let frontPage;
try {
  frontPage = readFileSync(new URL('./entry.png', import.meta.url));
} catch (error) {
  console.error(`Cannot read source entry.png; check that it exists and is readable: ${error.message}`);
  process.exit(1);
}
if (frontPage.length === 0) {
  console.error('Cannot copy source entry.png: the image file is empty.');
  process.exit(1);
}
try {
  mkdirSync(destination, { recursive: true });
  writeFileSync(resolve(destination, 'entry.png'), frontPage);
} catch (error) {
  console.error(`Cannot create the output directory or write entry.png in ${destination}: ${error.message}`);
  process.exit(1);
}
console.error(`Copied ${frontPage.length} bytes to ${resolve(destination, 'entry.png')}`);
