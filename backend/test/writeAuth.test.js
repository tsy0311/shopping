const test = require('node:test');
const assert = require('node:assert');
const requireWriteToken = require('../middleware/requireWriteToken');

function run(token, header) {
  const prev = process.env.API_WRITE_TOKEN;
  if (token === undefined) delete process.env.API_WRITE_TOKEN; else process.env.API_WRITE_TOKEN = token;
  let status = null, nextCalled = false;
  const res = { status(c) { status = c; return this; }, json() { return this; } };
  requireWriteToken({ headers: header ? { authorization: header } : {} }, res, () => { nextCalled = true; });
  if (prev === undefined) delete process.env.API_WRITE_TOKEN; else process.env.API_WRITE_TOKEN = prev;
  return { status, nextCalled };
}

test('rejects when no token is configured (fail closed)', () => {
  assert.deepStrictEqual(run(undefined, 'Bearer anything'), { status: 503, nextCalled: false });
});
test('rejects missing header', () => {
  assert.deepStrictEqual(run('t-ok', undefined), { status: 401, nextCalled: false });
});
test('rejects wrong token', () => {
  assert.deepStrictEqual(run('t-ok', 'Bearer t-bad'), { status: 401, nextCalled: false });
});
test('accepts correct token', () => {
  assert.deepStrictEqual(run('t-ok', 'Bearer t-ok'), { status: null, nextCalled: true });
});
