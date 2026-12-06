// In HYPERFOCUS ARCADE, placeholder games are hidden so new players never tap a dead end.
const assert = require('assert');
const { ARCADE_HIDDEN_GAMES, filterForArcade } = require('../systems/arcadeMode.js');

const db = {
  focus_primers: { title: 'F', games: [{ name: 'Pattern Blitz' }, { name: 'Shape Shifter' }] },
  flow_finders: { title: 'Fl', games: [{ name: 'Rhythm Sync' }, { name: 'Memory Palace' }] },
};
const { emptyCategories } = filterForArcade(db);

assert.deepStrictEqual(db.focus_primers.games.map((g) => g.name), ['Pattern Blitz'], 'stubs removed, real games kept');
assert.deepStrictEqual(db.flow_finders.games, [], 'category kept (other code indexes it) but emptied');
assert.deepStrictEqual(emptyCategories, ['flow_finders'], 'empty categories reported so their machines can be hidden');
for (const real of ['Pattern Blitz', 'Color Cascade', 'Number Rush', 'Category Jump', 'Brain Reset']) {
  assert.ok(!ARCADE_HIDDEN_GAMES.includes(real), `${real} stays playable`);
}
assert.strictEqual(ARCADE_HIDDEN_GAMES.length, 11, '10 one-line stubs + Shape Shifter');
// Lobby settings reach the game: sound off and calm motion.
const { arcadePrefs } = require('../systems/arcadeMode.js');
assert.deepStrictEqual(arcadePrefs({ HFZArcade: { getSettings: () => ({ sound: false }), prefersReducedMotion: () => true } }), { soundOff: true, calm: true });
assert.deepStrictEqual(arcadePrefs({ HFZArcade: { getSettings: () => ({ sound: true }), prefersReducedMotion: () => false } }), { soundOff: false, calm: false });
assert.deepStrictEqual(arcadePrefs({}), { soundOff: false, calm: false }, 'no bridge: nothing changes');
assert.deepStrictEqual(arcadePrefs({ HFZArcade: { getSettings() { throw new Error('x'); } } }), { soundOff: false, calm: false }, 'a broken bridge never breaks the game');
console.log('✅ arcade mode: all tests passed');
