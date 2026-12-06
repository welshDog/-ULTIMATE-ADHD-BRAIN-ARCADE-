// Arcade coin payout for HYPERFOCUS ARCADE: 5 + floor(score / 100), capped at 50.
const assert = require('assert');
const { coinsForScore } = require('../systems/arcadeCoins.js');

assert.strictEqual(coinsForScore(0), 5, 'finishing always pays 5');
assert.strictEqual(coinsForScore(250), 7, '+1 per 100 points');
assert.strictEqual(coinsForScore(99999), 50, 'capped at 50');
assert.strictEqual(coinsForScore(-10), 5, 'negative score pays the base');
assert.strictEqual(coinsForScore(NaN), 5, 'NaN pays the base');
assert.strictEqual(coinsForScore(undefined), 5, 'missing score pays the base');
console.log('✅ arcade coins: all tests passed');
