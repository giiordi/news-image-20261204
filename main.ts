// Deliver the prepared Friday Herald front page without changing its bytes.
// Its seven stories cover Huang's Senate grilling, Trump's 63 pardons and
// commutations, the Houthi attack killing Syria's naval chief, the UAE leaving
// the Sudan Quad, Turkey's earthquake, the UN's $2.8 billion hunger appeal,
// and India's passage of the Delimitation Bill.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const frontPage = readFileSync(new URL('./entry.png', import.meta.url));
mkdirSync(destination, { recursive: true });
writeFileSync(resolve(destination, 'entry.png'), frontPage);
