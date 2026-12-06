/* HYPERFOCUS ARCADE payout: ⚡ Arcade Coins for finishing a game. */
(function (root) {
  function coinsForScore(score) {
    var s = typeof score === 'number' && isFinite(score) ? Math.max(0, score) : 0;
    return Math.min(50, 5 + Math.floor(s / 100));
  }
  var api = { coinsForScore: coinsForScore };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.ArcadeCoins = api;
})(typeof window !== 'undefined' ? window : null);
