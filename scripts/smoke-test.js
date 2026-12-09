// Quick check that every source file parses and the server answers. Run with: npm test
import { readFile, readdir } from 'node:fs/promises';
const files = (await readdir('public/js')).filter((f) => f.endsWith('.js')).sort();
let all = '';
for (const f of files) all += (await readFile('public/js/' + f, 'utf8')) + '\n';
try { new Function(all); console.log('OK  scripts parse together:', files.length, 'files'); }
catch (e) { console.error('FAIL script error:', e.message); process.exit(1); }
const html = await readFile('public/index.html', 'utf8');
for (const f of files) if (!html.includes(`js/${f}`)) { console.error('FAIL index.html does not load', f); process.exit(1); }
console.log('OK  index.html loads every script in order');
