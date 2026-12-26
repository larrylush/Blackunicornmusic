// Black Unicorn Audio: separate MPS paid staging issuer. No Stripe/public free-form integration.
const TTL = 48 * 60 * 60;
const KEYS = new Set(['mps/mac', 'mps/windows', 'mps/web', 'mps/illustrated-manual', 'mps/user-manual', 'mps/install-guide', 'mps/bonus-collection-mac', 'mps/bonus-collection-windows', 'mps/bonus-ear-mac', 'mps/bonus-ear-windows', 'mps/bonus-collection-manual', 'mps/bonus-ear-manual']);
const EXTENSIONS = { 'mps/mac': /\.pkg$/i, 'mps/windows': /\.zip$/i, 'mps/web': /\.zip$/i, 'mps/illustrated-manual': /\.pdf$/i, 'mps/user-manual': /\.pdf$/i, 'mps/install-guide': /\.pdf$/i, 'mps/bonus-collection-mac': /\.pkg$/i, 'mps/bonus-collection-windows': /\.zip$/i, 'mps/bonus-ear-mac': /\.pkg$/i, 'mps/bonus-ear-windows': /\.zip$/i, 'mps/bonus-collection-manual': /\.pdf$/i, 'mps/bonus-ear-manual': /\.pdf$/i }; 
const utf8 = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });
const headers = { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff' };
const json = (value, status = 200) => Response.json(value, { status, headers });
const error = (message, status, extra = {}) => new Response(message, { status, headers: { ...headers, 'Content-Type': 'text/plain; charset=utf-8', ...extra } });
const b64 = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = (value) => {
  const bytes = Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  if (b64(bytes) !== value) throw new Error('Invalid encoding');
  return bytes;
};
const secretOK = value => typeof value === 'string' && value.length >= 32;
const hmacKey = secret => crypto.subtle.importKey('raw', utf8.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
async function authorized(request, secret) {
  const credential = request.headers.get('Authorization') || '';
  if (!secretOK(secret) || !credential.startsWith('Bearer ') || credential.length > 512) return false;
  const [a, b] = await Promise.all([credential.slice(7), secret].map(async value => new Uint8Array(await crypto.subtle.digest('SHA-256', utf8.encode(value)))));
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
function validFile(key, file) {
  return KEYS.has(key) && file && typeof file.objectKey === 'string' && file.objectKey.length <= 240 &&
    file.objectKey.startsWith(`paid/${key}/`) && /^[a-zA-Z0-9_./-]+$/.test(file.objectKey) &&
    file.objectKey.split('/').every(part => part && part !== '.' && part !== '..') &&
    typeof file.filename === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,150}\.(pkg|zip|pdf)$/i.test(file.filename) && EXTENSIONS[key].test(file.filename) &&
    file.objectKey.endsWith('/' + file.filename);
}
function origin(env) {
  const url = new URL(env.PUBLIC_BASE_URL);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error('Configure PUBLIC_BASE_URL');
  return url.origin;
}
async function sign(claims, secret) {
  const payload = b64(utf8.encode(JSON.stringify(claims)));
  const digest = new Uint8Array(await crypto.subtle.sign('HMAC', await hmacKey(secret), utf8.encode(payload)));
  return `${payload}.${b64(digest)}`;
}
async function claimsFrom(token, secret) {
  if (!/^[A-Za-z0-9_-]{1,2048}\.[A-Za-z0-9_-]{43}$/.test(token)) return null;
  try {
    const [payload, sig] = token.split('.');
    if (!await crypto.subtle.verify('HMAC', await hmacKey(secret), unb64(sig), utf8.encode(payload))) return null;
    const c = JSON.parse(decoder.decode(unb64(payload)));
    if (c.v !== 1 || c.scope !== 'mps-paid-staging' || !validFile(c.key, c) || !Number.isSafeInteger(c.iat) || !Number.isSafeInteger(c.exp) ||
        c.exp - c.iat !== TTL || typeof c.nonce !== 'string' || !/^[A-Za-z0-9_-]{22}$/.test(c.nonce) ||
        typeof c.etag !== 'string' || !c.etag || !Number.isSafeInteger(c.size) || c.size < 1) return null;
    return c;
  } catch { return null; }
}
function byteRange(value, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match || (!match[1] && !match[2])) return null;
  const first = match[1] ? Number(match[1]) : null;
  const last = match[2] ? Number(match[2]) : null;
  if ([first, last].some(n => n !== null && !Number.isSafeInteger(n))) return null;
  if (first === null) return last > 0 ? { offset: Math.max(0, size-last), length: Math.min(last,size) } : null;
  if (first >= size || (last !== null && last < first)) return null;
  return { offset: first, length: Math.min(last ?? size-1, size-1) - first + 1 };
}
function downloadHeaders(c, range) {
  const h = new Headers(headers);
  h.set('Content-Type', c.filename.toLowerCase().endsWith('.zip') ? 'application/zip' : c.filename.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'application/octet-stream');
  h.set('Content-Disposition', `attachment; filename="${c.filename}"`);
  h.set('Accept-Ranges', 'bytes');
  h.set('Content-Length', String(range ? range.length : c.size));
  h.set('ETag', `"${c.etag}"`);
  if (range) h.set('Content-Range', `bytes ${range.offset}-${range.offset+range.length-1}/${c.size}`);
  return h;
}
export function createHandler(now = () => Math.floor(Date.now()/1000)) {
  return async (request, env) => {
    const path = new URL(request.url).pathname;
    if (path === '/health' && request.method === 'GET') return json({ status: 'ok', stage: 'mps-paid-staging' });
    try {
      if (path === '/issue') {
        if (request.method !== 'POST') return error('Method not allowed', 405, { Allow: 'POST' });
        if (!await authorized(request, env.ISSUE_SECRET)) return error('Unauthorized', 401);
        if (!secretOK(env.TOKEN_SECRET) || env.TOKEN_SECRET === env.ISSUE_SECRET) return error('Service unavailable', 503);
        if (!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type') || '')) return error('Expected JSON', 415);
        const reader = request.body?.getReader();
        if (!reader) return error('Invalid request', 400);
        let input = '', size = 0;
        const dec = new TextDecoder();
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          size += value.byteLength;
          if (size > 1024) { await reader.cancel(); return error('Request too large', 413); }
          input += dec.decode(value, { stream: true });
        }
        input += dec.decode();
        let body;
        try { body = JSON.parse(input); } catch { return error('Invalid request', 400); }
        if (!body || !KEYS.has(body.key)) return error('Unknown MPS package', 400);
        const file = JSON.parse(env.PACKAGE_MANIFEST || '{}')[body.key];
        if (!validFile(body.key, file)) return error('Package not available', 404);
        const object = await env.DOWNLOADS.head(file.objectKey);
        if (!object || object.size < 1) return error('Package not available', 404);
        // Pin both the immutable release path and ETag, so old links cannot silently serve a different build.
        const issued = now();
        const claims = { v: 1, scope: 'mps-paid-staging', key: body.key, objectKey: file.objectKey, filename: file.filename, size: object.size, etag: object.etag,
          iat: issued, exp: issued + TTL, nonce: b64(crypto.getRandomValues(new Uint8Array(16))) };
        const token = await sign(claims, env.TOKEN_SECRET);
        return json({ url: `${origin(env)}/d/${token}`, expiresAt: new Date(claims.exp * 1000).toISOString() }, 201);
      }
      if (!path.startsWith('/d/')) return error('Not found', 404);
      if (request.method !== 'GET' && request.method !== 'HEAD') return error('Method not allowed', 405, { Allow: 'GET, HEAD' });
      if (!secretOK(env.TOKEN_SECRET)) return error('Service unavailable', 503);
      const c = await claimsFrom(path.slice(3), env.TOKEN_SECRET);
      if (!c || now() < c.iat) return error('Invalid download link', 403);
      if (now() >= c.exp) return error('This download link has expired. Contact Black Unicorn Audio with your order details for help.', 410);
      // A HEAD/GET scanner or an interrupted transfer must not consume the link.
      if (request.method === 'HEAD') {
        const obj = await env.DOWNLOADS.head(c.objectKey);
        return obj && obj.etag === c.etag && obj.size === c.size ? new Response(null, { headers: downloadHeaders(c) }) : error('Package unavailable', 404);
      }
      const rawRange = request.headers.get('Range');
      const ifRange = request.headers.get('If-Range');
      const range = rawRange && (!ifRange || ifRange === `"${c.etag}"`) ? byteRange(rawRange, c.size) : undefined;
      if (range === null) return error('Range not satisfiable', 416, { 'Content-Range': `bytes */${c.size}` });
      const object = await env.DOWNLOADS.get(c.objectKey, { onlyIf: { etagMatches: c.etag }, ...(range ? { range } : {}) });
      if (!object || !object.body || object.etag !== c.etag || object.size !== c.size) return error('Package unavailable', 404);
      return new Response(object.body, { status: range ? 206 : 200, headers: downloadHeaders(c, range) });
    } catch { return error('Download service temporarily unavailable', 503); }
  };
}
export default { fetch: createHandler() };
