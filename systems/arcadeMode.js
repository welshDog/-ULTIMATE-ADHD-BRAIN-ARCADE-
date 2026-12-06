/* HYPERFOCUS ARCADE mode: hide placeholder games so players never tap a dead end. */
(function (root) {
  var ARCADE_HIDDEN_GAMES = [
    'Shape Shifter', 'Dual N-Back Lite', 'Flanker Task', 'Stroop Challenge', 'Rhythm Sync', 'Memory Palace',
    'Word Chain Lightning', 'Visual Tracking', 'Movement Micro', 'Creativity Spark', 'Emotion Detective'
  ];
  /** Mutates db in place: removes hidden games; returns the categories left empty. */
  function filterForArcade(db) {
    var emptyCategories = [];
    Object.keys(db).forEach(function (cat) {
      db[cat].games = db[cat].games.filter(function (g) { return ARCADE_HIDDEN_GAMES.indexOf(g.name) === -1; });
      if (db[cat].games.length === 0) emptyCategories.push(cat);
    });
    return { emptyCategories: emptyCategories };
  }
  /** Lobby settings that the game should follow. Never throws. */
  function arcadePrefs(win) {
    try {
      var b = win && win.HFZArcade;
      if (!b) return { soundOff: false, calm: false };
      return { soundOff: b.getSettings().sound === false, calm: !!b.prefersReducedMotion() };
    } catch (e) { return { soundOff: false, calm: false }; }
  }
  var api = { ARCADE_HIDDEN_GAMES: ARCADE_HIDDEN_GAMES, filterForArcade: filterForArcade, arcadePrefs: arcadePrefs };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.ArcadeMode = api;
})(typeof window !== 'undefined' ? window : null);
