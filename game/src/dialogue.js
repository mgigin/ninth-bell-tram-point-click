'use strict';
/* Dialogue lines: Sari drives, Bram remembers every wrong order. */
(function () {
  const NB = window.NinthBell;
  const el = (id) => document.getElementById(id);

  NB.say = function say(speaker, line) {
    el('speaker').textContent = speaker;
    el('dialogueLine').textContent = line;
    el('portrait').textContent = speaker.startsWith('BRAM') ? 'BRAM' : 'SARI';
  };

  NB.setStatus = function setStatus(text) {
    el('statusLine').textContent = text;
  };

  NB.bramRemembers = function bramRemembers(kind, fallback) {
    const seen = NB.state.mistakesRemembered.includes(kind);
    if (seen && NB.state.mistakes >= 2) {
      NB.say('BRAM · FERRYMAN', 'Again? I remember. Chart, sluice, token, lever, bell — in that order.');
    } else if (seen) {
      NB.say('BRAM · FERRYMAN', 'I remember that one. The chart will tell you the order.');
    } else {
      NB.say('BRAM · FERRYMAN', fallback);
    }
  };

  NB.hint = function hint() {
    const s = NB.state;
    if (s.won) NB.say('SARI · CONDUCTOR', 'Nine bells, dry steps, twelve passengers home. That is the job.');
    else if (!s.chartRead) NB.say('SARI · CONDUCTOR', 'First the tide chart. Guessing at a flood is how trams drown.');
    else if (!s.sluiceOpen) NB.say('SARI · CONDUCTOR', 'Chart says: open the sluice and drop the tide below the third step.');
    else if (!s.tokenInLever) NB.say('SARI · CONDUCTOR', 'Water is down. My copper token wakes the points lever.');
    else if (!s.pointsSet) NB.say('SARI · CONDUCTOR', 'Token is in. Pull the lever and set the points for the crossing.');
    else NB.say('SARI · CONDUCTOR', 'Points are set. Ring the ninth bell and we roll!');
    NB.setStatus('Hint given. Bram nods like he knew it all along.');
  };
})();
