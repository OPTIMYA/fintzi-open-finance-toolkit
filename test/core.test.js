import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { transform } from '../src/core.js';

const example = readFileSync(new URL('../examples/transactions.csv', import.meta.url), 'utf8');

test('separates currencies and adds decimal amounts exactly', () => {
  const { transactions, summary } = JSON.parse(transform(example));
  assert.equal(transactions[0].description, 'Example, income');
  assert.deepEqual(summary.USD, { income: '100.00', expenses: '25.50', net: '74.50' });
  assert.equal(summary.COP.net, '1000.00');
});

test('rejects invalid calendar dates', () => {
  assert.throws(() => transform(example.replace('2026-01-01', '2026-02-30')), /Invalid transaction/);
});
