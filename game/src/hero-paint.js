'use strict';
/* Sari the conductor, large in the foreground, and the points lever. */
(function () {
  const NB = window.NinthBell;

  NB.paintHero = function paintHero(ctx) {
    const x = 742;
    const y = 800;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(0.8, 0.8);
    ctx.translate(-x, -y);
    /* Boots in the flood, long yellow coat, coral scarf. */
    ctx.fillStyle = '#241a4d';
    ctx.fillRect(x - 58, y - 92, 42, 92);
    ctx.fillRect(x + 22, y - 92, 42, 92);
    NB.poly(ctx, [[x - 86, y - 70], [x - 62, y - 330], [x + 66, y - 330], [x + 92, y - 70]], '#f2b33d');
    NB.poly(ctx, [[x - 62, y - 330], [x, y - 250], [x + 66, y - 330], [x + 40, y - 360], [x - 38, y - 360]], '#ffd166');
    ctx.fillStyle = '#241a4d';
    for (let i = 0; i < 4; i++) NB.circle(ctx, x + 4, y - 236 + i * 44, 7, '#241a4d');
    ctx.fillStyle = '#8a5a12'; ctx.fillRect(x - 70, y - 150, 146, 20);
    NB.circle(ctx, x + 4, y - 140, 15, '#ffe9b8');
    /* Head, hair bun and conductor cap. */
    NB.circle(ctx, x + 2, y - 408, 54, '#8a4b2a');
    NB.circle(ctx, x + 48, y - 448, 24, '#1d1430');
    ctx.fillStyle = '#1d1430';
    ctx.beginPath(); ctx.ellipse(x - 6, y - 438, 56, 34, -0.25, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#31559e';
    ctx.beginPath(); ctx.ellipse(x + 2, y - 452, 62, 26, 0, Math.PI, 0); ctx.fill();
    ctx.fillRect(x - 60, y - 456, 124, 16);
    NB.circle(ctx, x + 2, y - 470, 13, '#ffd166');
    ctx.fillStyle = '#241a4d'; ctx.font = 'bold 17px Arial'; ctx.textAlign = 'center';
    ctx.fillText('9', x + 2, y - 464);
    /* Face turned toward the tram: eyes, smile, cheek. */
    NB.circle(ctx, x - 20, y - 408, 6, '#1d1430');
    NB.circle(ctx, x + 24, y - 408, 6, '#1d1430');
    ctx.strokeStyle = '#1d1430'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x + 2, y - 388, 20, 0.15 * Math.PI, 0.8 * Math.PI); ctx.stroke();
    NB.circle(ctx, x - 36, y - 384, 10, 'rgba(255,122,89,.65)');
    /* Coral scarf flying toward the bell tower. */
    NB.poly(ctx, [[x - 34, y - 356], [x + 42, y - 356], [x + 128, y - 316], [x + 96, y - 286], [x + 30, y - 318], [x - 26, y - 322]], '#ff6b4a');
    /* Left arm pointing at the tram, right arm reaching for the lever. */
    ctx.strokeStyle = '#f2b33d'; ctx.lineWidth = 34;
    ctx.beginPath(); ctx.moveTo(x - 56, y - 310); ctx.lineTo(x - 150, y - 252); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 58, y - 310); ctx.lineTo(x + 128, y - 252); ctx.stroke();
    NB.circle(ctx, x - 156, y - 248, 19, '#8a4b2a');
    NB.circle(ctx, x + 134, y - 248, 19, '#8a4b2a');
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 22px Arial';
    ctx.fillText('SARI', x + 2, y - 104);
    ctx.restore();
  };

  NB.paintLever = function paintLever(ctx) {
    const x = 872;
    const pulled = NB.state.pointsSet;
    ctx.fillStyle = '#173f4d';
    ctx.beginPath(); ctx.roundRect(x - 58, 548, 116, 118, 14); ctx.fill();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.roundRect(x - 58, 548, 116, 118, 14); ctx.stroke();
    ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 19px Arial'; ctx.textAlign = 'center';
    ctx.fillText(pulled ? 'POINTS ✓' : 'TOKEN SLOT', x, 642);
    NB.circle(ctx, x, 592, 17, NB.state.tokenInLever ? '#57e6c9' : '#241a4d');
    if (NB.state.tokenInLever) {
      ctx.fillStyle = '#241a4d'; ctx.font = 'bold 19px Arial';
      ctx.fillText('9', x, 599);
    }
    ctx.strokeStyle = '#c47f17'; ctx.lineWidth = 15; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, 560);
    ctx.lineTo(x + (pulled ? 74 : -58), pulled ? 486 : 462);
    ctx.stroke();
    NB.circle(ctx, x + (pulled ? 78 : -62), pulled ? 482 : 458, 24, '#ff6b4a');
    NB.circle(ctx, x, 560, 19, '#ffd166');
  };

  NB.paintRain = function paintRain(ctx) {
    ctx.strokeStyle = 'rgba(190,240,255,.5)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (let i = 0; i < 54; i++) {
      const x = (i * 149) % 1280;
      const y = 70 + (i * 83) % 560;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 12, y + 34); ctx.stroke();
    }
  };
})();
