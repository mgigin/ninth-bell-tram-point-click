'use strict';
/* Three labelled hotspots, always visible and usable-looking. */
(function () {
  const NB = window.NinthBell;
  const el = (id) => document.getElementById(id);

  NB.bindHotspots = function bindHotspots() {
    el('hotSluice').addEventListener('click', NB.turnSluiceWheel);
    el('hotLever').addEventListener('click', NB.pullPointsLever);
    el('hotBell').addEventListener('click', NB.ringNinthBell);
    el('slotChart').addEventListener('click', NB.readTideChart);
    el('slotToken').addEventListener('click', NB.selectToken);
  };

  NB.paintHotspotStates = function paintHotspotStates() {
    const s = NB.state;
    el('hotSluice').classList.toggle('done', s.sluiceOpen);
    el('hotLever').classList.toggle('done', s.pointsSet);
    el('hotBell').classList.toggle('done', s.bellRung);
    el('hotSluice').innerHTML = '<span class="key">1</span>' + (s.sluiceOpen ? 'SLUICE OPEN ✓' : 'SLUICE WHEEL');
    el('hotLever').innerHTML = '<span class="key">2</span>' + (s.pointsSet ? 'POINTS SET ✓' : 'POINTS LEVER');
    el('hotBell').innerHTML = '<span class="key">3</span>' + (s.bellRung ? 'BELL NINE ✓' : 'BELL ROPE');
  };
})();
