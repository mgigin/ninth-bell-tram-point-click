'use strict';
/* Exactly two inventory objects: the copper token and the tide chart. */
(function () {
  const NB = window.NinthBell;
  const el = (id) => document.getElementById(id);

  NB.readTideChart = function readTideChart() {
    const s = NB.state;
    if (s.won) { NB.hint(); return; }
    s.chartRead = true;
    s.selected = 'chart';
    NB.say('SARI · CONDUCTOR', 'Chart: sluice first, token in the lever, points, then bell nine.');
    NB.setStatus('Tide chart read ✓ — safe order: 1 sluice → token → 2 lever → 3 bell.');
    NB.renderAll();
  };

  NB.selectToken = function selectToken() {
    const s = NB.state;
    if (s.tokenInLever) {
      NB.say('SARI · CONDUCTOR', 'Token is already in the lever, shining like a little moon.');
      return;
    }
    s.selected = s.selected === 'token' ? null : 'token';
    NB.say('SARI · CONDUCTOR', s.selected
      ? 'Copper token ready. Now the points lever, once the water drops.'
      : 'Token back in my pocket. For now.');
    NB.setStatus(s.selected ? 'Copper token selected — click the POINTS LEVER to use it.' : 'Nothing selected.');
    NB.renderAll();
  };

  NB.paintInventorySelection = function paintInventorySelection() {
    el('slotToken').classList.toggle('selected', NB.state.selected === 'token');
    el('slotChart').classList.toggle('selected', NB.state.selected === 'chart');
    el('slotToken').innerHTML = NB.state.tokenInLever
      ? '<span class="icon">🪙</span>TOKEN IN LEVER ✓'
      : '<span class="icon">🪙</span>COPPER TOKEN';
    el('slotChart').innerHTML = NB.state.chartRead
      ? '<span class="icon">🗺️</span>CHART READ ✓'
      : '<span class="icon">🗺️</span>TIDE CHART';
  };
})();
