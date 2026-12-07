'use strict';
/* Painted backdrop: night sky, clock tower, flooded street and tide steps. */
(function () {
  const NB = window.NinthBell;

  function poly(ctx, points, fill) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function circle(ctx, x, y, r, fill) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function paintSky(ctx) {
    const sky = ctx.createLinearGradient(0, 0, 0, 560);
    sky.addColorStop(0, '#241a5e');
    sky.addColorStop(0.55, '#31559e');
    sky.addColorStop(1, '#1b8a8f');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1280, 800);
    circle(ctx, 150, 128, 46, '#fff3c4');
    circle(ctx, 132, 116, 40, '#31559e');
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    const stars = [[70,90],[300,80],[470,120],[640,76],[820,104],[1010,84],[1180,140],[560,160],[900,168],[240,190]];
    for (const [x, y] of stars) { ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = 'rgba(36,26,94,.55)';
    for (const [x, y, w] of [[210,150,260],[620,128,320],[980,176,280]]) {
      ctx.beginPath(); ctx.ellipse(x, y, w / 2, 30, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x + 60, y - 22, w / 3, 26, 0, 0, Math.PI * 2); ctx.fill();
    }
  }

  function paintBuildings(ctx) {
    const blocks = [
      [0, 250, 150, 300, '#3b2a6e'], [140, 300, 130, 250, '#4a3278'],
      [262, 228, 118, 322, '#33255f'], [700, 286, 120, 264, '#3b2a6e'],
    ];
    for (const [x, y, w, h, c] of blocks) {
      ctx.fillStyle = c; ctx.fillRect(x, y, w, h);
      poly(ctx, [[x - 8, y], [x + w / 2, y - 52], [x + w + 8, y]], '#241a4d');
      for (let r = 0; r < 4; r++) for (let col = 0; col < 3; col++) {
        ctx.fillStyle = (r + col) % 2 ? '#ffd166' : '#9fe8dd';
        ctx.fillRect(x + 18 + col * (w - 36) / 3, y + 30 + r * 58, 24, 34);
      }
    }
  }

  function paintClockTower(ctx) {
    ctx.fillStyle = '#5b3a8e'; ctx.fillRect(980, 150, 190, 420);
    ctx.fillStyle = '#4a2f78'; ctx.fillRect(980, 150, 34, 420);
    poly(ctx, [[962, 156], [1075, 58], [1188, 156]], '#ff7a59');
    circle(ctx, 1075, 52, 14, '#ffd166');
    circle(ctx, 1075, 238, 66, '#fff3d6');
    circle(ctx, 1075, 238, 56, '#ffe9b8');
    ctx.strokeStyle = '#241a4d'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(1075, 238); ctx.lineTo(1075, 196); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1075, 238); ctx.lineTo(1112, 254); ctx.stroke();
    circle(ctx, 1075, 238, 8, '#ff7a59');
    ctx.fillStyle = '#241a4d'; ctx.font = 'bold 25px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('8:53', 1075, 322);
    /* Belfry arch with the ninth bell. */
    ctx.fillStyle = '#241a4d';
    ctx.beginPath(); ctx.moveTo(1022, 470); ctx.lineTo(1022, 386);
    ctx.quadraticCurveTo(1075, 338, 1128, 386); ctx.lineTo(1128, 470); ctx.closePath(); ctx.fill();
    const swing = NB.state.bellRung ? Math.sin(NB.state.bellSwing) * 10 : 0;
    ctx.save(); ctx.translate(1075 + swing, 392); ctx.rotate(swing * 0.012);
    poly(ctx, [[-30, 44], [-18, -6], [18, -6], [30, 44]], '#f2b33d');
    ctx.fillStyle = '#c47f17'; ctx.fillRect(-34, 42, 68, 10);
    circle(ctx, 0, 60, 9, '#8a5a12');
    ctx.restore();
    ctx.strokeStyle = '#ffe9b8'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(1075, 452); ctx.quadraticCurveTo(1096, 520, 1086, 592); ctx.stroke();
    ctx.fillStyle = '#ffd166'; ctx.fillRect(1000, 476, 150, 40);
    ctx.fillStyle = '#241a4d'; ctx.font = 'bold 24px Arial';
    ctx.fillText('BELL 9', 1075, 504);
  }

  function paintFlood(ctx) {
    const waterTop = NB.state.sluiceOpen ? 596 : 548;
    const water = ctx.createLinearGradient(0, waterTop, 0, 800);
    water.addColorStop(0, '#1fc8b8'); water.addColorStop(1, '#0d6e8c');
    ctx.fillStyle = '#2a1e52'; ctx.fillRect(0, 520, 1280, 280);
    ctx.fillStyle = water; ctx.fillRect(0, waterTop, 1280, 800 - waterTop);
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      const x = 30 + (i * 173) % 1220;
      const y = waterTop + 22 + (i * 47) % 190;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 26, y - 9, x + 54, y); ctx.stroke();
    }
    /* Tram tracks vanishing through the flood. */
    ctx.strokeStyle = '#ffe9b8'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(300, 800); ctx.lineTo(560, 560); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(760, 800); ctx.lineTo(660, 560); ctx.stroke();
    ctx.strokeStyle = 'rgba(36,26,77,.8)'; ctx.lineWidth = 9;
    for (let i = 0; i < 7; i++) {
      const t = i / 6;
      ctx.beginPath();
      ctx.moveTo(300 + 260 * t, 800 - 240 * t);
      ctx.lineTo(760 - 100 * t, 800 - 240 * t);
      ctx.stroke();
    }
    /* Three tide steps; the third is the danger line. */
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = ['#6b5aa8', '#58478f', '#463874'][i];
      ctx.fillRect(24, 612 + i * 42, 250 - i * 34, 40);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 21px Arial'; ctx.textAlign = 'left';
      ctx.fillText('STEP ' + (i + 1), 40, 640 + i * 42);
    }
    ctx.fillStyle = NB.state.sluiceOpen ? '#57e6c9' : '#ff8a70';
    ctx.font = 'bold 27px Arial';
    ctx.fillText(NB.state.sluiceOpen ? 'TIDE FALLING ↓' : 'TIDE RISING ↑', 352, 586);
  }

  function paintSluice(ctx) {
    ctx.fillStyle = '#173f4d'; ctx.fillRect(120, 430, 150, 150);
    ctx.fillStyle = '#1fc8b8'; ctx.fillRect(132, 520, 126, 48);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 13;
    ctx.beginPath(); ctx.arc(195, 472, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 10;
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 4 + (NB.state.sluiceOpen ? 0.7 : 0);
      ctx.beginPath();
      ctx.moveTo(195 - Math.cos(a) * 52, 472 - Math.sin(a) * 52);
      ctx.lineTo(195 + Math.cos(a) * 52, 472 + Math.sin(a) * 52);
      ctx.stroke();
    }
    circle(ctx, 195, 472, 16, '#ff7a59');
    if (NB.state.sluiceOpen) {
      ctx.fillStyle = 'rgba(159,232,221,.9)';
      poly(ctx, [[150, 568], [240, 568], [282, 660], [108, 660]], 'rgba(159,232,221,.75)');
    }
  }

  NB.paintBrushTexture = function paintBrushTexture(ctx) {
    /* Gouache brush strokes so the scene reads painted, not flat vector. */
    const tones = ['rgba(255,255,255,.10)', 'rgba(20,16,54,.14)', 'rgba(255,209,102,.10)', 'rgba(87,230,201,.10)'];
    ctx.lineCap = 'round';
    for (let i = 0; i < 220; i++) {
      const x = (i * 173) % 1280;
      const y = 70 + (i * 97) % 660;
      const len = 26 + (i * 37) % 70;
      ctx.strokeStyle = tones[i % tones.length];
      ctx.lineWidth = 5 + (i % 4) * 3;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len / 2, y - 8 + (i % 5) * 4, x + len, y + (i % 3) * 5);
      ctx.stroke();
    }
  };

  NB.paintBackdrop = function paintBackdrop(ctx) {
    paintSky(ctx);
    paintBuildings(ctx);
    paintClockTower(ctx);
    paintFlood(ctx);
    paintSluice(ctx);
  };
  NB.poly = poly;
  NB.circle = circle;
})();
