const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { spawn } = require('node:child_process');

test('server.js passes connection options the driver accepts', { timeout: 15000 }, async (t) => {
  // Nothing listens on port 1: valid options reach the network, invalid ones fail while parsing.
  const child = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
    env: { ...process.env, PORT: '0', MONGODB_URI: 'mongodb://127.0.0.1:1/test?serverSelectionTimeoutMS=200' },
  });
  t.after(() => child.kill());
  let stderr = '';
  for await (const chunk of child.stderr) {
    stderr += chunk;
    if (/MongoDB connection error: \w+/.test(stderr)) break;
  }
  assert.match(stderr, /MongooseServerSelectionError/);
});
