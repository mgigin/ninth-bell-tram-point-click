'use strict';
/* Boot, HUD rendering and the painted frame loop. */
(function () {
  const NB = window.NinthBell;
  const el = (id) => document.getElementById(id);
  const canvas = el('scene');
  const ctx = canvas.getContext('2d');

  NB.renderHud = function renderHud() {
    el('tideValue').textContent = NB.tideLabel() + (NB.state.sluiceOpen ? ' ↓' : ' ↑');
    el('clockValue').textContent = NB.clockLabel();
    el('tideMeter').classList.toggle('danger', !NB.state.sluiceOpen);
    el('objective').textContent = NB.state.won
      ? 'Last tram across. Twelve passengers home.'
      : 'Get the last tram across before the third step drowns.';
    el('winBanner').classList.toggle('show', NB.state.won);
  };

  NB.renderAll = function renderAll() {
    NB.paintBackdrop(ctx);
    NB.paintBrushTexture(ctx);
    NB.paintFerry(ctx);
    NB.paintTram(ctx);
    NB.paintLever(ctx);
    NB.paintHero(ctx);
    NB.paintRain(ctx);
    NB.renderHud();
    NB.paintHotspotStates();
    NB.paintInventorySelection();
  };

  NB.bindHotspots();
  NB.bindKeyboard();
  NB.applyShotState();
  NB.renderAll();
  setInterval(NB.tickClock, 1000);
  setInterval(() => {
    if (NB.state.bellRung && !NB.state.frozen) {
      NB.state.bellSwing += 0.35;
      NB.renderAll();
    }
  }, 90);
})();
