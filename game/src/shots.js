'use strict';
/* Deterministic screenshot states: cover, play, memory, finale. */
(function () {
  const NB = window.NinthBell;

  NB.applyShotState = function applyShotState() {
    const shot = new URLSearchParams(location.search).get('shot');
    if (!shot) return false;
    NB.state.frozen = true;
    if (shot === 'play') {
      NB.state.chartRead = true;
      NB.state.sluiceOpen = true;
      NB.state.tideMeters = 1.4;
      NB.state.secondsLeft = 5 * 60 + 42;
      NB.say('SARI · CONDUCTOR', 'Tide is falling — token in the lever, then bell nine!');
      NB.setStatus('Sluice open ✓ — tide 3.2 m → 1.4 m. Next: copper token into the lever.');
    } else if (shot === 'memory') {
      NB.state.mistakes = 2;
      NB.state.mistakesRemembered = ['bell-before-points', 'lever-before-sluice'];
      NB.state.secondsLeft = 6 * 60 + 8;
      NB.say('BRAM · FERRYMAN', 'Again? I remember. Chart, sluice, token, lever, bell — in that order.');
      NB.setStatus('Bram remembers ×2. The tide chart knows the safe order.');
    } else if (shot === 'finale') {
      NB.state.chartRead = true;
      NB.state.sluiceOpen = true;
      NB.state.tokenInLever = true;
      NB.state.pointsSet = true;
      NB.state.bellRung = true;
      NB.state.won = true;
      NB.state.tideMeters = 1.4;
      NB.state.secondsLeft = 3 * 60 + 19;
      NB.state.tramShift = 150;
      NB.say('SARI · CONDUCTOR', 'Nine bells! Last tram across, tide beaten, everybody home!');
      NB.setStatus('WIN ✓ — chart → sluice → token → lever → bell. Press R to play again.');
    }
    return true;
  };
})();
