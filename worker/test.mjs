// Node 24. No network or account credentials are used.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { crc32, deflateSync } from 'node:zlib';

const { default: worker } = await import(process.env.TEST_BUNDLE === '1' ? './dist/index.js' : './index.mjs');
const origin = 'https://doping.uz';
const hostname = 'antidoni-tg.abzalbejokker11.workers.dev';
const headers = { origin, 'content-type': 'application/json', 'cf-connecting-ip': '192.0.2.7' };
const message = { action: 'sendMessage', chatId: 'ADMIN', text: '🎓 <b>TEST NATIJASI</b>\nSinov', turnstileToken: 'test-token' };
const drug = { name: 'Sinov-Med', turnstileToken: 'test-token' };
const allow = { limit: async () => ({ success: true }) };
const deny = { limit: async () => ({ success: false }) };

function fixture(t, action = 'telegram') {
  const s = {
    verify: { success: true, action, hostname },
    model: { response: { candidates: [{ ingredient: 'Meldonium' }] } },
    telegram: { ok: true, result: { id: 123, text: 'private' } },
    requests: [], prompts: []
  };
  const env = {
    TURNSTILE_SECRET: 'test-secret', BOT_TOKEN: '1:test-only', ADMIN_ID: '101', CHANNEL_ID: '-202',
    REQUEST_LIMITER: allow, AI_LIMITER: allow, PHOTO_LIMITER: allow, AI_ENABLED: 'true',
    AI: { run: async (...args) => { s.prompts.push(args); return s.model; } }
  };
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    s.requests.push({ url, ...options });
    if (url === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') return Response.json(s.verify);
    if (url.startsWith('https://api.telegram.org/bot1:test-only/')) return Response.json(s.telegram);
    throw Error('unexpected request');
  });
  s.env = env;
  s.post = (body, route = action === 'telegram' ? '/' : '/drug-parse', overrides = {}) =>
    worker.fetch(new Request('https://' + hostname + route, {
      method: 'POST', headers: { ...headers, ...overrides },
      body: typeof body === 'string' ? body : JSON.stringify(body)
    }), env);
  return s;
}

test('isolated challenge uses a fresh CSP nonce, no form data, exact origin and actions', async () => {
  const get = () => worker.fetch(new Request('https://' + hostname + '/challenge'), {});
  const response = await get();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(response.headers.get('referrer-policy'), 'no-referrer');
  const csp = response.headers.get('content-security-policy');
  assert.match(csp, /frame-ancestors https:\/\/doping\.uz;/);
  assert.notEqual(csp, (await get()).headers.get('content-security-policy'));
  const [, nonce, script] = (await response.text()).match(/<script nonce="([^"]+)">([\s\S]+?)<\/script>/);
  assert.ok(csp.includes("'nonce-" + nonce + "'"));
  const sent = [], scripts = [];
  let start;
  const parent = { postMessage: (msg, target) => sent.push([msg.type, target]) };
  runInNewContext(script, {
    parent, addEventListener: (_, fn) => { start = fn; }, removeEventListener() {},
    document: { createElement: () => ({}), head: { append: tag => scripts.push(tag) } }
  });
  assert.deepEqual(sent, [['doping-ready', origin]]);
  const data = { type: 'doping-config', sitekey: 'test-public-key', action: 'drug_parse' };
  start({ data, origin: 'https://example.org', source: parent });
  start({ data, origin, source: {} });
  start({ data: { ...data, action: 'other' }, origin, source: parent });
  assert.equal(scripts.length, 0);
  start({ data, origin, source: parent });
  assert.equal(scripts[0].src, 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit');
});

test('CORS, routes, body, method, token, caller and rate bounds fail closed', async t => {
  const s = fixture(t);
  const options = await worker.fetch(new Request('https://' + hostname + '/', { method: 'OPTIONS', headers }), {});
  assert.equal(options.status, 204);
  assert.equal(options.headers.get('access-control-allow-origin'), origin);
  assert.equal((await worker.fetch(new Request('https://' + hostname, { headers }), {})).status, 405);
  assert.equal((await s.post(message, '/', { origin: 'https://example.org' })).status, 403);
  assert.equal((await s.post(message, '/', { 'cf-connecting-ip': '' })).status, 403);
  assert.equal((await s.post(message, '/', { 'content-type': 'text/plain' })).status, 415);
  assert.equal((await s.post(message, '/other')).status, 404);
  assert.equal((await s.post(message, '/?foo=1')).status, 400);
  assert.equal((await s.post('{')).status, 400);
  assert.equal((await s.post('x'.repeat(4200), '/drug-parse')).status, 413);
  assert.equal((await s.post(message, '/', { 'content-length': '5000000' })).status, 413);
  for (const turnstileToken of ['', 'a'.repeat(2049), 1]) {
    assert.equal((await s.post({ ...message, turnstileToken })).status, 403);
  }
  s.env.REQUEST_LIMITER = deny;
  assert.equal((await s.post(message)).status, 429);
  delete s.env.REQUEST_LIMITER;
  assert.equal((await s.post(message)).status, 503);
  assert.equal(s.requests.length, 0);
});

test('Turnstile checks success, hostname, action and a fresh token on each request', async t => {
  const s = fixture(t);
  for (const patch of [{ hostname: 'doping.uz' }, { action: 'drug_parse' }, { success: false }]) {
    s.verify = { success: true, action: 'telegram', hostname, ...patch };
    assert.equal((await s.post(message)).status, 403);
  }
  assert.equal(s.requests.length, 3);
  for (const r of s.requests) assert.equal(r.body.get('response'), message.turnstileToken);
});

test('Telegram only receives a server-mapped destination, plain text and fixed action', async t => {
  const s = fixture(t);
  for (const patch of [{ action: 'other' }, { chatId: '101' }, { chatId: 'CHANNEL' },
    { foo: 'extra' }, { text: '' }, { text: 'other' }, { text: message.text + 'x'.repeat(2048) }]) {
    assert.equal((await s.post({ ...message, ...patch })).status, 400);
  }
  assert.equal(s.requests.length, 0);
  assert.deepEqual(await (await s.post(message)).json(), { ok: true });
  assert.equal(s.requests[1].url, 'https://api.telegram.org/bot1:test-only/sendMessage');
  assert.equal(s.requests[1].body.get('chat_id'), s.env.ADMIN_ID);
  assert.ok(!s.requests[1].body.has('parse_mode'));
  assert.equal(s.requests[1].body.get('text'), '🎓 TEST NATIJASI\nSinov');
  s.telegram = { ok: false, description: 'sensitive upstream error' };
  assert.deepEqual(await (await s.post(message)).json(), { ok: false, error: 'unavailable' });
});

// A synthetic blank PNG at the dimensions used by js/app.js.
function blankCanvas(width = 1200) {
  function chunk(name, data) {
    const tmp = Buffer.alloc(data.length + 12);
    tmp.writeUInt32BE(data.length);
    tmp.write(name, 4);
    data.copy(tmp, 8);
    tmp.writeUInt32BE(crc32(tmp.subarray(4, -4)), tmp.length - 4);
    return tmp;
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width);
  header.writeUInt32BE(800, 4);
  header[8] = 8;
  return 'data:image/png;base64,' + Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', header), chunk('IDAT', deflateSync(Buffer.alloc((width + 1) * 800))),
    chunk('IEND', Buffer.alloc(0))]).toString('base64');
}

test('public photo is off by default, requires consent, PNG, template and quota', async t => {
  const s = fixture(t);
  const data = { action: 'sendPhoto', chatId: 'CHANNEL', caption: '🏆 <b>ANTIDOPING kursi</b>\n🆔 AD-ABC12345',
    photoBase64: blankCanvas(), consent: true, turnstileToken: 'test-token' };
  assert.equal((await s.post(data)).status, 403);
  s.env.CHANNEL_ENABLED = 'true';
  assert.equal((await s.post({ ...data, consent: false })).status, 403);
  for (const patch of [{ chatId: 'ADMIN' }, { caption: 'bad' }, { caption: data.caption + 'x'.repeat(1024) },
    { photoBase64: 'data:image/png;base64,AAAA' }, { photoBase64: blankCanvas(1000) },
    { photoBase64: 'data:image/png;base64,' + 'A'.repeat(2796208) }]) {
    assert.equal((await s.post({ ...data, ...patch })).status, 400);
  }
  s.env.PHOTO_LIMITER = deny;
  assert.equal((await s.post(data)).status, 429);
  s.env.PHOTO_LIMITER = allow;
  assert.equal(s.requests.length, 0);
  assert.deepEqual(await (await s.post(data)).json(), { ok: true });
  assert.equal(s.requests[1].body.get('chat_id'), s.env.CHANNEL_ID);
  assert.ok(s.requests[1].body.get('photo').size > 0);
  assert.match(s.requests[1].body.get('caption'), /AD-ABC12345/);
  assert.ok(!s.requests[1].body.get('caption').includes('kursi'));
});

test('AI rejects extra data, contacts, too-long names, unavailable service or quota', async t => {
  const s = fixture(t, 'drug_parse');
  for (const name of ['', 'xxx@example.org', '+998 90 000 00 00', '01234567', 'X'.repeat(101), 'a\nb', {}]) {
    assert.equal((await s.post({ ...drug, name })).status, 400);
  }
  assert.equal((await s.post({ ...drug, ism: 'Test' })).status, 400);
  s.env.AI_ENABLED = 'false';
  assert.equal((await s.post(drug)).status, 403);
  s.env.AI_ENABLED = 'true';
  s.env.AI_LIMITER = deny;
  assert.equal((await s.post(drug)).status, 429);
  assert.equal(s.requests.length + s.prompts.length, 0);
  s.env.AI_LIMITER = allow;
  s.env.AI.run = async () => { throw Error('private billing detail'); };
  assert.deepEqual(await (await s.post(drug)).json(), { ok: false, error: 'unavailable' });
});

test('AI sees only the name. Unknown and malformed output cannot produce a verdict', async t => {
  const s = fixture(t, 'drug_parse');
  assert.deepEqual(await (await s.post(drug)).json(), { candidates: [{ ingredient: 'meldonium' }] });
  const [model, prompt] = s.prompts[0];
  assert.match(model, /llama-3\.3-70b-instruct-fp8-fast/);
  assert.equal(prompt.response_format.type, 'json_schema');
  assert.equal(prompt.messages[1].content, JSON.stringify({ name: drug.name }));
  assert.ok(!JSON.stringify(prompt).includes('test-token'));
  s.model = { response: '{"candidates":[]}' };
  assert.deepEqual(await (await s.post(drug)).json(), { candidates: [] });
  const candidate = { ingredient: 'ibuprofen' };
  for (const response of ['broken', {}, { candidates: [], status: 'allowed' },
    { candidates: [{ ...candidate, ok: true }] }, { candidates: [candidate, { ingredient: 'unrecognized' }] },
    { candidates: [{ ingredient: 'permitted' }] }, { candidates: [candidate, candidate] },
    { candidates: Array(7).fill(candidate) }]) {
    s.model = { response };
    assert.deepEqual(await (await s.post(drug)).json(), { ok: false, error: 'unavailable' });
  }
});
