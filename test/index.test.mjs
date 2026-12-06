import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('mcp-ts-structured-json-guard', async () => {
  assert.equal(mod.checkRequiredKeys({ a: 1 }, ['a', 'b']).missing[0], 'b');
});
