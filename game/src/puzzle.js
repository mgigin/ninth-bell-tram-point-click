'use strict';
/* Puzzle chain: chart -> sluice -> token -> lever -> ninth bell. */
(function () {
  const NB = window.NinthBell;

  NB.turnSluiceWheel = function turnSluiceWheel() {
    const s = NB.state;
    if (s.won) { NB.hint(); return; }
    if (s.sluiceOpen) {
      NB.say('SARI · CONDUCTOR', 'Sluice is open and singing. Tide is down to 1.4 metres.');
      return;
    }
    if (!s.chartRead) {
      NB.rememberMistake('sluice-before-chart');
      NB.bramRemembers('sluice-before-chart', 'Wheel before chart? That is how the last tram got wet feet.');
      NB.setStatus('Bram remembers that. Read the TIDE CHART first.');
      NB.renderAll();
      return;
    }
    s.sluiceOpen = true;
    s.tideMeters = 1.4;
    NB.say('SARI · CONDUCTOR', 'There she goes — tide falling, third step is ours again!');
    NB.setStatus('Sluice open ✓ — tide 3.2 m → 1.4 m. Next: copper token into the lever.');
    NB.renderAll();
  };

  NB.pullPointsLever = function pullPointsLever() {
    const s = NB.state;
    if (s.won) { NB.hint(); return; }
    if (s.pointsSet) {
      NB.say('SARI · CONDUCTOR', 'Points are set for the crossing. Only the bell is left.');
      return;
    }
    if (!s.sluiceOpen) {
      NB.rememberMistake('lever-before-sluice');
      NB.bramRemembers('lever-before-sluice', 'Lever in a flood? The points are under water, conductor.');
      NB.setStatus('Bram remembers that. Drop the tide with the SLUICE WHEEL first.');
      NB.renderAll();
      return;
    }
    if (!s.tokenInLever) {
      if (s.selected !== 'token') {
        NB.say('SARI · CONDUCTOR', 'Lever is asleep. It wants my copper token first.');
        NB.setStatus('Select the COPPER TOKEN, then click the POINTS LEVER.');
        return;
      }
      s.tokenInLever = true;
      s.selected = null;
      NB.say('SARI · CONDUCTOR', 'Token in. Now pull, Sari — pull like the tide owes you money!');
      NB.setStatus('Token in lever ✓ — click the POINTS LEVER again to pull it.');
      NB.renderAll();
      return;
    }
    s.pointsSet = true;
    NB.say('SARI · CONDUCTOR', 'Clunk! Points set. Twelve passengers, hold on to your hats!');
    NB.setStatus('Points set ✓ — ring the BELL ROPE for bell nine.');
    NB.renderAll();
  };

  NB.ringNinthBell = function ringNinthBell() {
    const s = NB.state;
    if (s.won) { NB.hint(); return; }
    if (!s.pointsSet) {
      NB.rememberMistake('bell-before-points');
      NB.bramRemembers('bell-before-points', 'Bell before points? You would ring her straight into the flood.');
      NB.setStatus('Bram remembers that. Set the points before bell nine.');
      NB.renderAll();
      return;
    }
    s.bellRung = true;
    s.won = true;
    s.tramShift = 150;
    NB.say('SARI · CONDUCTOR', 'Nine bells! Last tram across, tide beaten, everybody home!');
    NB.setStatus('WIN ✓ — chart → sluice → token → lever → bell. Press R to play again.');
    NB.renderAll();
  };

  NB.tickClock = function tickClock() {
    const s = NB.state;
    if (s.frozen || s.won) return;
    s.secondsLeft -= 1;
    if (s.secondsLeft <= 0) {
      s.secondsLeft = 7 * 60;
      if (!s.sluiceOpen) s.tideMeters = 3.2;
      NB.say('BRAM · FERRYMAN', 'Clock resets, tide does not care. Chart, sluice, token, lever, bell.');
      NB.setStatus('The seven minutes ran out — Bram winds the tower clock back.');
    }
    NB.renderHud();
  };
})();
