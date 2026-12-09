// LOHA: Forge Your Iron — local dev server.
// Serves /public and proxies AI checks to the Anthropic Messages API.
// No dependencies: needs Node 18+ (built-in fetch). Run: npm start
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'public');
const PORT = Number(process.env.PORT || 5173);
const KEY = process.env.ANTHROPIC_API_KEY || '';
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5';
const MAX_BODY = 20 * 1024 * 1024; // 20 MB of base64 images
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json' };

// Simple per-IP rate limit for the AI route (prototype only).
const hits = new Map();
const limited = (ip) => { const now = Date.now(); const h = (hits.get(ip) || []).filter((t) => now - t < 60_000); h.push(now); hits.set(ip, h); return h.length > 20; };

function readBody(req) {
  return new Promise((ok, no) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > MAX_BODY) { no(new Error('too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => ok(Buffer.concat(chunks).toString('utf8')));
    req.on('error', no);
  });
}

async function callClaude(prompt, images) {
  const content = [
    ...images.slice(0, 4).map((d) => {
      const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(d);
      if (!m) throw new Error('images must be base64 data URLs (jpeg, png or webp)');
      return { type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } };
    }),
    { type: 'text', text: prompt },
  ];
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL, max_tokens: 1024, messages: [{ role: 'user', content }] }),
  });
  if (!r.ok) throw new Error(`Anthropic API ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const j = await r.json();
  return (j.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('');
}

const send = (res, code, body, type = 'application/json') => { res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' }); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname === '/api/health') return send(res, 200, { ok: true, ai: Boolean(KEY), model: KEY ? MODEL : null });
    if (url.pathname === '/api/ai' && req.method === 'POST') {
      if (!KEY) return send(res, 503, { error: 'Set ANTHROPIC_API_KEY to enable AI checks' });
      if (limited(req.socket.remoteAddress)) return send(res, 429, { error: 'Too many AI checks; wait a minute' });
      const { prompt, images = [] } = JSON.parse(await readBody(req));
      if (typeof prompt !== 'string' || prompt.length > 6000) return send(res, 400, { error: 'bad prompt' });
      return send(res, 200, { text: await callClaude(prompt, images) });
    }
    let p = normalize(join(root, url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname)));
    if (!p.startsWith(root)) return send(res, 403, 'forbidden', 'text/plain');
    if ((await stat(p).catch(() => null))?.isDirectory()) p = join(p, 'index.html');
    const data = await readFile(p);
    return send(res, 200, data, TYPES[extname(p)] || 'application/octet-stream');
  } catch (e) {
    if (e.code === 'ENOENT') return send(res, 404, 'not found', 'text/plain');
    console.error(e);
    return send(res, 500, { error: e.message });
  }
}).listen(PORT, () => {
  console.log(`LOHA running at http://localhost:${PORT}`);
  console.log(KEY ? `AI checks on (${MODEL})` : 'AI checks off: set ANTHROPIC_API_KEY in your environment to turn them on');
});
