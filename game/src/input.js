'use strict';
/* Keyboard play: 1-3 hotspots, C chart, T token, H hint, R restart. */
(function () {
  const NB = window.NinthBell;

  NB.bindKeyboard = function bindKeyboard() {
    document.addEventListener('keydown', (event) => {
      const key = event.key.toLowerCase();
      if (key === '1') NB.turnSluiceWheel();
      else if (key === '2') NB.pullPointsLever();
      else if (key === '3') NB.ringNinthBell();
      else if (key === 'c') NB.readTideChart();
      else if (key === 't') NB.selectToken();
      else if (key === 'h') NB.hint();
      else if (key === 'r') NB.resetGame();
    });
  };
})();
