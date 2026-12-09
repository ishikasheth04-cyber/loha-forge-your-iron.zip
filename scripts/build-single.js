// Builds dist/loha.html: one self-contained file (for hosting as a single page or a Claude artifact).
import { readFile, writeFile, mkdir } from 'node:fs/promises';
const html = await readFile('public/index.html', 'utf8');
const srcs = [...html.matchAll(/<script src="(js\/[^"]+)"><\/script>\n?/g)];
let js = '';
for (const m of srcs) js += (await readFile('public/' + m[1], 'utf8')) + '\n';
let out = html.replace(/<script src="js\/[^"]+"><\/script>\n?/g, '');
out = out.replace('</body>', '<script>{\n' + js + '}</script>\n</body>');
await mkdir('dist', { recursive: true });
await writeFile('dist/loha.html', out);
console.log('Wrote dist/loha.html', out.length, 'bytes');
