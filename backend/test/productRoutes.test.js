const { test, before, after, beforeEach, afterEach, mock } = require('node:test');
const assert = require('node:assert');
const express = require('express');
const Product = require('../models/Product');
const productRoutes = require('../routes/productRoutes');

const TOKEN = 't-ok';
const VALID = { title: 'Shoe', price: 10, brand: 'Acme', thumbnail: 'shoe.png' };
const prevToken = process.env.API_WRITE_TOKEN;
let server, url, insertOne;

before(async () => {
  const app = express();
  app.use(express.json());
  app.use('/api/products', productRoutes);
  await new Promise((resolve) => { server = app.listen(0, '127.0.0.1', resolve); });
  url = `http://127.0.0.1:${server.address().port}/api/products`;
});
after(() => {
  server.close();
  if (prevToken === undefined) delete process.env.API_WRITE_TOKEN; else process.env.API_WRITE_TOKEN = prevToken;
});
beforeEach(() => {
  process.env.API_WRITE_TOKEN = TOKEN;
  // Stub only the driver call, so mongoose still casts and validates.
  insertOne = mock.method(Product.collection, 'insertOne', async () => ({ acknowledged: true }));
});
afterEach(() => mock.restoreAll());

const post = (body, headers = { authorization: `Bearer ${TOKEN}` }) =>
  fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) });

test('GET returns products without a token', async () => {
  mock.method(Product, 'find', async () => [new Product(VALID)]);
  const res = await fetch(url);
  assert.strictEqual(res.status, 200);
  const [product] = await res.json();
  assert.deepStrictEqual({ ...product, ...VALID }, product);
});

test('GET returns 500 when the query fails', async () => {
  mock.method(Product, 'find', async () => { throw new Error('db down'); });
  const res = await fetch(url);
  assert.strictEqual(res.status, 500);
  assert.deepStrictEqual(await res.json(), { message: 'db down' });
});

test('POST with the token saves the product and drops unknown fields', async () => {
  const res = await post({ ...VALID, price: '10', admin: true });
  assert.strictEqual(res.status, 201);
  const body = await res.json();
  assert.deepStrictEqual({ ...body, ...VALID }, body);
  assert.ok(body._id && body.createdAt && body.updatedAt);
  assert.strictEqual(insertOne.mock.callCount(), 1);
  const saved = insertOne.mock.calls[0].arguments[0];
  assert.deepStrictEqual({ ...saved, ...VALID }, saved);
  assert.ok(!('admin' in saved));
});

for (const field of Object.keys(VALID)) {
  test(`POST without ${field} returns 400 and saves nothing`, async () => {
    const res = await post({ ...VALID, [field]: undefined });
    assert.strictEqual(res.status, 400);
    assert.match((await res.json()).message, new RegExp(`\`${field}\` is required`));
    assert.strictEqual(insertOne.mock.callCount(), 0);
  });
}

test('POST with a non-numeric price returns 400 and saves nothing', async () => {
  const res = await post({ ...VALID, price: 'free' });
  assert.strictEqual(res.status, 400);
  assert.strictEqual(insertOne.mock.callCount(), 0);
});

for (const [name, headers] of [
  ['no token', {}],
  ['a wrong token', { authorization: 'Bearer t-bad' }],
  ['a non-Bearer scheme', { authorization: `Basic ${TOKEN}` }],
]) {
  test(`POST with ${name} returns 401 and saves nothing`, async () => {
    const res = await post(VALID, headers);
    assert.strictEqual(res.status, 401);
    assert.strictEqual(insertOne.mock.callCount(), 0);
  });
}

test('POST returns 503 and saves nothing when API_WRITE_TOKEN is unset', async () => {
  delete process.env.API_WRITE_TOKEN;
  const res = await post(VALID);
  assert.strictEqual(res.status, 503);
  assert.strictEqual(insertOne.mock.callCount(), 0);
});
