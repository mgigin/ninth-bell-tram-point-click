'use strict';
/* Tide, clock and puzzle progress for The Ninth Bell Tram. */
window.NinthBell = window.NinthBell || {};
const NB = window.NinthBell;

NB.freshState = function freshState() {
  return {
    chartRead: false,
    sluiceOpen: false,
    tokenInLever: false,
    pointsSet: false,
    bellRung: false,
    won: false,
    mistakes: 0,
    mistakesRemembered: [],
    selected: null,
    tideMeters: 3.2,
    secondsLeft: 7 * 60,
    frozen: false,
    tramShift: 0,
    bellSwing: 0,
  };
};
NB.state = NB.freshState();

NB.resetGame = function resetGame() {
  const frozen = NB.state.frozen;
  NB.state = NB.freshState();
  NB.state.frozen = frozen;
  NB.say('SARI · CONDUCTOR', "Water's at the third step — one bell, then we roll!");
  NB.setStatus('The tide chart knows the safe order. Bram the ferryman is watching.');
  NB.renderAll();
};

NB.tideLabel = function tideLabel() {
  return NB.state.tideMeters.toFixed(1) + ' m';
};

NB.clockLabel = function clockLabel() {
  const s = Math.max(0, NB.state.secondsLeft);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
};

NB.rememberMistake = function rememberMistake(kind) {
  NB.state.mistakes += 1;
  if (!NB.state.mistakesRemembered.includes(kind)) {
    NB.state.mistakesRemembered.push(kind);
  }
};
