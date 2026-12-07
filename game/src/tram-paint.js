'use strict';
/* The coral last tram, its passengers and Bram's ferry boat. */
(function () {
  const NB = window.NinthBell;

  function rounded(ctx, x, y, w, h, r, fill) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function passenger(ctx, x, y, coat, skin) {
    NB.circle(ctx, x, y, 17, skin);
    ctx.fillStyle = coat;
    ctx.beginPath(); ctx.ellipse(x, y + 34, 24, 26, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#241a4d';
    ctx.beginPath(); ctx.ellipse(x, y - 13, 19, 9, 0, Math.PI, 0); ctx.fill();
  }

  NB.paintTram = function paintTram(ctx) {
    const shift = NB.state.tramShift;
    ctx.save();
    ctx.translate(shift - 64, -26);
    /* Roof pantograph and destination board. */
    ctx.strokeStyle = '#241a4d'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(470, 318); ctx.lineTo(560, 252); ctx.lineTo(650, 318); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(500, 252); ctx.lineTo(620, 252); ctx.stroke();
    rounded(ctx, 330, 306, 470, 252, 34, '#ff6b4a');
    rounded(ctx, 330, 306, 470, 58, 28, '#d94f30');
    ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 34px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('LAST TRAM · 9', 565, 346);
    /* Lit windows with waiting passengers. */
    const coats = ['#31559e', '#1b8a8f', '#7a3b8e', '#c47f17'];
    for (let i = 0; i < 4; i++) {
      const x = 356 + i * 112;
      rounded(ctx, x, 382, 94, 104, 16, '#ffe9a8');
      passenger(ctx, x + 47, 430, coats[i], ['#8a4b2a', '#ffd9b3', '#6e3b22', '#f2c49b'][i]);
      ctx.strokeStyle = '#8a2f1d'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.roundRect(x, 382, 94, 104, 16); ctx.stroke();
    }
    ctx.fillStyle = '#fff3d6'; ctx.fillRect(330, 502, 470, 20);
    ctx.fillStyle = '#241a4d'; ctx.font = 'bold 25px Arial';
    ctx.fillText('12 PASSENGERS', 500, 547);
    /* Headlamp beam cutting the flood. */
    if (!NB.state.won) {
      NB.poly(ctx, [[800, 486], [1030, 430], [1030, 560], [800, 522]], 'rgba(255,240,170,.34)');
    }
    NB.circle(ctx, 792, 504, 24, '#fff6bf');
    NB.circle(ctx, 792, 504, 13, '#ffd166');
    /* Wheels half-submerged, reflections below. */
    for (const x of [420, 700]) {
      NB.circle(ctx, x, 574, 42, '#241a4d');
      NB.circle(ctx, x, 574, 20, '#f2b33d');
      ctx.fillStyle = 'rgba(255,107,74,.35)';
      ctx.beginPath(); ctx.ellipse(x, 640, 66, 16, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  NB.paintFerry = function paintFerry(ctx) {
    /* Bram remembers every wrong order from his little boat. */
    NB.poly(ctx, [[28, 520], [150, 520], [128, 556], [52, 556]], '#7a4a21');
    ctx.fillStyle = '#31559e'; ctx.fillRect(74, 452, 34, 62);
    NB.circle(ctx, 91, 436, 21, '#f2c49b');
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(91, 462, 17, 24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd166'; ctx.fillRect(62, 408, 58, 14);
    ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(112, 470); ctx.lineTo(168, 540); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 19px Arial'; ctx.textAlign = 'left';
    ctx.fillText('BRAM', 58, 592);
    if (NB.state.mistakes > 0) {
      ctx.fillStyle = '#241a4d';
      ctx.beginPath(); ctx.roundRect(118, 392, 150, 40, 12); ctx.fill();
      ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 19px Arial';
      ctx.fillText('I remember ×' + NB.state.mistakes, 132, 418);
    }
  };
})();
