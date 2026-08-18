/* ════════════════════════════════════════════════════════════════
   PROCEDURAL SCENES — cinematic canvas placeholders for the three
   Seedance clips. Each is a pure function of scroll progress p∈[0,1]
   (plus a clock t for ambient motion), so they scrub exactly like a
   video frame sequence. Swapped out for real frames via config.js.
   ════════════════════════════════════════════════════════════════ */
(function () {
  const TAU = Math.PI * 2;
  const EMERALD = "18,226,140";
  const CREAM = "242,234,216";

  /* deterministic pseudo-random (stable particles across frames) */
  function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  function voidBase(ctx, w, h) {
    ctx.fillStyle = "#060807";
    ctx.fillRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h * 0.42, Math.max(w, h) * 0.75);
    g.addColorStop(0, "rgba(16,26,20,.9)");
    g.addColorStop(0.55, "rgba(8,12,10,.4)");
    g.addColorStop(1, "rgba(6,8,7,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function vignette(ctx, w, h, a) {
    const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.72);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(0,0,0," + (a == null ? 0.62 : a) + ")");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function dust(ctx, w, h, t, drift, n) {
    ctx.save();
    for (let i = 0; i < n; i++) {
      const depth = 0.3 + rnd(i) * 0.7;
      const x = ((rnd(i + 50) + drift * depth * 0.08 + t * 0.004 * depth) % 1 + 1) % 1 * w;
      const y = ((rnd(i + 99) + t * 0.002 * depth) % 1 + 1) % 1 * h;
      const r = depth * 1.6;
      ctx.globalAlpha = 0.05 + depth * 0.16;
      ctx.fillStyle = "rgba(" + EMERALD + ",1)";
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  /* stylized figure: standing, arms crossed. ang = view angle (rad);
     shoulders foreshorten with cos, rim light tracks the key light. */
  function figurePath(ctx, cx, baseY, H, ang) {
    const fw = 0.35 + 0.65 * Math.abs(Math.cos(ang));   // foreshortening
    const sw = H * 0.24 * fw;                            // shoulder half-width
    const hw = H * 0.068 * (0.8 + 0.2 * fw);             // head half-width
    const hipW = sw * 0.60;
    const legW = sw * 0.46;
    const headCY = baseY - H * 0.885;
    const neckY = baseY - H * 0.80;
    const shY = baseY - H * 0.735;                       // shoulder line
    const armY = baseY - H * 0.56;                       // crossed-arms bulge
    const hipY = baseY - H * 0.42;
    const lean = Math.sin(ang) * H * 0.012;              // subtle parallax lean

    ctx.beginPath();
    ctx.ellipse(cx + lean, headCY, hw, H * 0.082, 0, 0, TAU);       // head
    /* body outline, one closed contour: neck → shoulder → crossed
       arms → waist → hip → legs → floor and back up the other side */
    ctx.moveTo(cx - hw * 0.62 + lean, neckY - H * 0.03);
    ctx.lineTo(cx - hw * 0.62 + lean, neckY);
    ctx.bezierCurveTo(cx - sw * 0.55, neckY + H * 0.005, cx - sw * 0.96, shY - H * 0.02, cx - sw, shY + H * 0.03);
    ctx.bezierCurveTo(cx - sw * 1.05, armY - H * 0.055, cx - sw * 1.04, armY + H * 0.02, cx - sw * 0.9, armY + H * 0.05);
    ctx.bezierCurveTo(cx - sw * 0.72, hipY - H * 0.03, cx - hipW * 1.02, hipY - H * 0.01, cx - hipW, hipY);
    ctx.bezierCurveTo(cx - hipW * 0.98, hipY + H * 0.06, cx - legW, baseY - H * 0.18, cx - legW * 0.92, baseY);
    ctx.lineTo(cx + legW * 0.92, baseY);
    ctx.bezierCurveTo(cx + legW, baseY - H * 0.18, cx + hipW * 0.98, hipY + H * 0.06, cx + hipW, hipY);
    ctx.bezierCurveTo(cx + hipW * 1.02, hipY - H * 0.01, cx + sw * 0.72, hipY - H * 0.03, cx + sw * 0.9, armY + H * 0.05);
    ctx.bezierCurveTo(cx + sw * 1.04, armY + H * 0.02, cx + sw * 1.05, armY - H * 0.055, cx + sw, shY + H * 0.03);
    ctx.bezierCurveTo(cx + sw * 0.96, shY - H * 0.02, cx + sw * 0.55, neckY + H * 0.005, cx + hw * 0.62 + lean, neckY);
    ctx.lineTo(cx + hw * 0.62 + lean, neckY - H * 0.03);
    ctx.closePath();
  }

  /* post-fill detailing drawn INTO the silhouette */
  function figureDetail(ctx, cx, baseY, H, ang, glow) {
    const fw = 0.35 + 0.65 * Math.abs(Math.cos(ang));
    const sw = H * 0.24 * fw;
    const armY = baseY - H * 0.56;
    /* leg separation notch */
    ctx.save();
    ctx.fillStyle = "#060807";
    ctx.beginPath();
    ctx.moveTo(cx - H * 0.012, baseY);
    ctx.lineTo(cx, baseY - H * 0.26);
    ctx.lineTo(cx + H * 0.012, baseY);
    ctx.closePath(); ctx.fill();
    /* crossed-arms crease: faint emerald catch-light across the chest */
    ctx.strokeStyle = "rgba(" + EMERALD + "," + 0.16 * glow + ")";
    ctx.lineWidth = Math.max(1, H * 0.006);
    ctx.beginPath();
    ctx.moveTo(cx - sw * 0.78, armY - H * 0.01);
    ctx.bezierCurveTo(cx - sw * 0.2, armY + H * 0.035, cx + sw * 0.2, armY - H * 0.045, cx + sw * 0.78, armY + H * 0.015);
    ctx.stroke();
    ctx.restore();
  }

  function drawFigure(ctx, cx, baseY, H, ang, glow, cheap) {
    const rimSide = Math.sin(ang) >= 0 ? -1 : 1; // key light swaps as he turns
    if (cheap) { /* reflections: one flat fill, no shadow/clip passes */
      figurePath(ctx, cx, baseY, H, ang);
      ctx.fillStyle = "rgba(14,42,30,.9)";
      ctx.fill();
      return;
    }
    /* glow pass */
    ctx.save();
    ctx.shadowColor = "rgba(" + EMERALD + "," + (0.85 * glow) + ")";
    ctx.shadowBlur = H * 0.07;
    ctx.shadowOffsetX = rimSide * H * 0.028;
    figurePath(ctx, cx, baseY, H, ang);
    ctx.fillStyle = "#04120c";
    ctx.fill();
    ctx.restore();
    /* body fill: near-black with faint emerald sheen on lit side */
    const g = ctx.createLinearGradient(cx + rimSide * H * 0.3, 0, cx - rimSide * H * 0.3, 0);
    g.addColorStop(0, "rgba(14,42,30," + (0.55 + 0.4 * glow) + ")");
    g.addColorStop(0.35, "#081009");
    g.addColorStop(1, "#050706");
    figurePath(ctx, cx, baseY, H, ang);
    ctx.fillStyle = g;
    ctx.fill();
    /* rim stroke on lit edge */
    ctx.save();
    figurePath(ctx, cx, baseY, H, ang);
    ctx.clip();
    const rg = ctx.createLinearGradient(cx + rimSide * H * 0.34, 0, cx + rimSide * H * 0.05, 0);
    rg.addColorStop(0, "rgba(" + EMERALD + "," + (0.75 * glow) + ")");
    rg.addColorStop(1, "rgba(" + EMERALD + ",0)");
    ctx.fillStyle = rg;
    ctx.fillRect(Math.min(cx + rimSide * H * 0.34, cx + rimSide * H * 0.05), baseY - H, H * 0.29, H);
    ctx.restore();
    figureDetail(ctx, cx, baseY, H, ang, glow);
  }

  function holoPanel(ctx, x, y, pw, ph, alpha, seed, t) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = "rgba(" + EMERALD + ",.55)";
    ctx.shadowBlur = pw * 0.12;
    ctx.fillStyle = "rgba(8,22,16,.82)";
    ctx.strokeStyle = "rgba(" + EMERALD + ",.65)";
    ctx.lineWidth = Math.max(1, pw * 0.008);
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, pw, ph, pw * 0.03); else ctx.rect(x, y, pw, ph);
    ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;
    /* fake UI content */
    ctx.fillStyle = "rgba(" + EMERALD + ",.8)";
    ctx.fillRect(x + pw * 0.08, y + ph * 0.12, pw * (0.25 + rnd(seed) * 0.3), ph * 0.07);
    ctx.fillStyle = "rgba(" + CREAM + ",.4)";
    for (let i = 0; i < 4; i++) {
      const lw = pw * (0.3 + rnd(seed + i * 7) * 0.5);
      ctx.fillRect(x + pw * 0.08, y + ph * (0.32 + i * 0.14), lw, ph * 0.045);
    }
    /* tiny live graph */
    ctx.strokeStyle = "rgba(" + EMERALD + ",.9)";
    ctx.lineWidth = Math.max(1, pw * 0.006);
    ctx.beginPath();
    for (let i = 0; i <= 12; i++) {
      const gx = x + pw * 0.08 + (pw * 0.84 / 12) * i;
      const gy = y + ph * 0.9 - Math.abs(Math.sin(seed + i * 0.9 + t * 0.02)) * ph * 0.12;
      i ? ctx.lineTo(gx, gy) : ctx.moveTo(gx, gy);
    }
    ctx.stroke();
    ctx.restore();
  }

  /* ═══ SCENE 1 — HERO ORBIT (360° around the figure) ═══ */
  function hero(ctx, w, h, p, t) {
    voidBase(ctx, w, h);
    const ang = p * TAU;                       // one full orbit over the scrub
    const H = Math.min(h * 0.62, w * 0.55);
    const cx = w / 2, baseY = h * 0.82;

    /* volumetric key-light cone that sweeps opposite the orbit */
    const lx = cx + Math.sin(ang) * w * 0.28;
    const cone = ctx.createLinearGradient(lx, 0, cx, baseY);
    cone.addColorStop(0, "rgba(" + EMERALD + ",.10)");
    cone.addColorStop(1, "rgba(" + EMERALD + ",0)");
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(lx - w * 0.03, -h * 0.05); ctx.lineTo(lx + w * 0.03, -h * 0.05);
    ctx.lineTo(cx + H * 0.75, baseY); ctx.lineTo(cx - H * 0.75, baseY);
    ctx.closePath(); ctx.fill();

    dust(ctx, w, h, t, Math.sin(ang) * 6, 46);

    /* floor light ring (stage) with orbit tick */
    ctx.save();
    ctx.translate(cx, baseY + H * 0.012);
    ctx.scale(1, 0.22);
    ctx.strokeStyle = "rgba(" + EMERALD + ",.5)";
    ctx.lineWidth = 2;
    ctx.shadowColor = "rgba(" + EMERALD + ",.8)"; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(0, 0, H * 0.52, 0, TAU); ctx.stroke();
    ctx.globalAlpha = 0.25;
    ctx.beginPath(); ctx.arc(0, 0, H * 0.72, 0, TAU); ctx.stroke();
    /* tick marks the camera position on the orbit */
    ctx.globalAlpha = 1;
    ctx.fillStyle = "rgba(" + EMERALD + ",1)";
    ctx.beginPath(); ctx.arc(Math.cos(ang - Math.PI / 2) * H * 0.72, Math.sin(ang - Math.PI / 2) * H * 0.72, 6, 0, TAU); ctx.fill();
    ctx.restore();

    /* reflection */
    ctx.save();
    ctx.translate(0, baseY * 2 + H * 0.02);
    ctx.scale(1, -1);
    ctx.globalAlpha = 0.10;
    drawFigure(ctx, cx, baseY, H * 0.98, ang, 0.6, true);
    ctx.restore();
    const fg = ctx.createLinearGradient(0, baseY, 0, baseY + H * 0.4);
    fg.addColorStop(0, "rgba(6,8,7,0)"); fg.addColorStop(1, "rgba(6,8,7,1)");
    ctx.fillStyle = fg; ctx.fillRect(0, baseY, w, h - baseY);

    drawFigure(ctx, cx, baseY, H, ang, 0.75 + 0.25 * Math.abs(Math.sin(ang)));
    vignette(ctx, w, h, 0.6);
  }

  /* ═══ SCENE 2 — THE BUILDER (desk + holo screens, slow push-in) ═══ */
  function builder(ctx, w, h, p, t) {
    voidBase(ctx, w, h);
    const zoom = 1 + p * 0.45;                 // cinematic push-in
    const cx = w / 2, cy = h * 0.58;
    ctx.save();
    ctx.translate(cx, cy); ctx.scale(zoom, zoom); ctx.translate(-cx, -cy);

    dust(ctx, w, h, t, p * 4, 36);

    /* orbiting holographic screens (deterministic layout) */
    const N = 11;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU + 0.4;
      const rad = w * (0.18 + rnd(i + 3) * 0.14);
      const px = cx + Math.cos(a) * rad * 1.18;
      const py = cy - h * 0.12 + Math.sin(a) * rad * 0.42 - rnd(i) * h * 0.1
               + Math.sin(t * 0.014 + i) * h * 0.008;          // idle float
      const depth = 0.55 + 0.45 * Math.sin(a);                  // fake z
      const pw = w * 0.13 * depth * (1 + rnd(i + 11) * 0.5);
      const ph = pw * 0.62;
      if (depth < 0.62) holoPanel(ctx, px - pw / 2, py - ph / 2, pw, ph, 0.55 * depth + p * 0.25, i * 13.7, t);
    }

    /* seated figure from behind: head + shoulders over desk */
    const H = h * 0.36;
    ctx.save();
    ctx.shadowColor = "rgba(" + EMERALD + ",.5)"; ctx.shadowBlur = 22; ctx.shadowOffsetX = -H * 0.02;
    ctx.fillStyle = "#050807";
    ctx.beginPath();
    ctx.ellipse(cx, cy - H * 0.30, H * 0.085, H * 0.105, 0, 0, TAU);         // head
    ctx.moveTo(cx - H * 0.30, cy + H * 0.6);
    ctx.bezierCurveTo(cx - H * 0.32, cy - H * 0.02, cx - H * 0.26, cy - H * 0.20, cx - H * 0.09, cy - H * 0.22);
    ctx.lineTo(cx + H * 0.09, cy - H * 0.22);
    ctx.bezierCurveTo(cx + H * 0.26, cy - H * 0.20, cx + H * 0.32, cy - H * 0.02, cx + H * 0.30, cy + H * 0.6);
    ctx.closePath(); ctx.fill();
    ctx.restore();

    /* desk surface + lit front edge */
    const deskY = cy + H * 0.34;
    ctx.fillStyle = "#04130d";
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.32, deskY); ctx.lineTo(cx + w * 0.32, deskY);
    ctx.lineTo(cx + w * 0.44, deskY + H * 0.42); ctx.lineTo(cx - w * 0.44, deskY + H * 0.42);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(" + EMERALD + ",.5)";
    ctx.lineWidth = 2;
    ctx.shadowColor = "rgba(" + EMERALD + ",.7)"; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(cx - w * 0.32, deskY); ctx.lineTo(cx + w * 0.32, deskY); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#03110b";
    ctx.fillRect(0, deskY + H * 0.42, w, h);
    const dg = ctx.createLinearGradient(0, deskY, 0, deskY + H * 0.5);
    dg.addColorStop(0, "rgba(" + EMERALD + ",.16)"); dg.addColorStop(1, "rgba(" + EMERALD + ",0)");
    ctx.fillStyle = dg; ctx.fillRect(cx - w * 0.44, deskY, w * 0.88, H * 0.5);

    /* foreground screens (closer than camera focus → soft & bright) */
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU + 0.4;
      const depth = 0.55 + 0.45 * Math.sin(a);
      if (depth >= 0.62) {
        const rad = w * (0.18 + rnd(i + 3) * 0.14);
        const px = cx + Math.cos(a) * rad * 1.18;
        const py = cy - h * 0.12 + Math.sin(a) * rad * 0.42 - rnd(i) * h * 0.1
                 + Math.sin(t * 0.014 + i) * h * 0.008;
        const pw = w * 0.13 * depth * (1 + rnd(i + 11) * 0.5);
        holoPanel(ctx, px - pw / 2, py - pw * 0.31, pw, pw * 0.62, 0.55 + p * 0.3, i * 13.7, t);
      }
    }
    ctx.restore();
    vignette(ctx, w, h, 0.55 + p * 0.15);
  }

  /* ═══ SCENE 3 — THE CLOSER (gallery walk toward camera) ═══ */
  function closer(ctx, w, h, p, t) {
    voidBase(ctx, w, h);
    const cx = w / 2, horizon = h * 0.46;
    const f = w * 0.9;                          // focal length
    const walk = p * 30;                        // camera dolly (world units)

    /* corridor of glowing wall panels, one-point perspective */
    for (let i = 13; i >= 0; i--) {
      for (const side of [-1, 1]) {
        const z = (i * 3.2 - (walk % 3.2)) + 2.2;
        if (z < 0.6) continue;
        const s = f / (f / 18 * z + f * 0.12);
        const scale = Math.min(2.4, s);
        const px = cx + side * w * 0.42 * scale;
        const pw = w * 0.16 * scale, ph = w * 0.105 * scale;
        const alpha = Math.max(0, Math.min(0.85, 1.25 - z * 0.075));
        holoPanel(ctx, px - pw / 2, horizon - ph * 0.55, pw, ph, alpha * 0.8, i * 7.3 + side * 3, t);
        /* floor reflection strip */
        ctx.save();
        ctx.globalAlpha = alpha * 0.16;
        ctx.fillStyle = "rgba(" + EMERALD + ",1)";
        ctx.fillRect(px - pw / 2, horizon + ph * 0.5, pw, ph * 0.5);
        ctx.restore();
      }
    }

    /* floor guide lines converging to vanishing point */
    ctx.save();
    ctx.strokeStyle = "rgba(" + EMERALD + ",.18)";
    ctx.lineWidth = 1;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + side * w * 0.05, horizon);
      ctx.lineTo(cx + side * w * 0.55, h);
      ctx.stroke();
    }
    ctx.restore();

    dust(ctx, w, h, t, p * 10, 40);

    /* the walk: figure grows as he approaches; gait bob settles
       into the hero pose over the last 15% */
    const settle = Math.min(1, Math.max(0, (p - 0.85) / 0.15));
    const gait = Math.sin(p * 46) * (1 - settle);
    const H = h * (0.30 + p * 0.42);
    const baseY = h * 0.78 + H * 0.06 + gait * H * 0.012;
    const swayA = gait * 0.22 * (1 - settle);   // shoulder sway while walking
    ctx.save();
    ctx.globalAlpha = 0.14;
    ctx.translate(0, baseY * 2 + H * 0.03); ctx.scale(1, -1);
    drawFigure(ctx, cx + gait * H * 0.01, baseY, H * 0.97, swayA, 0.5, true);
    ctx.restore();
    drawFigure(ctx, cx + gait * H * 0.01, baseY, H, swayA, 0.7 + settle * 0.3);

    /* final beat: emerald backlight flare as he hits the pose */
    if (settle > 0) {
      const fl = ctx.createRadialGradient(cx, baseY - H * 0.55, 0, cx, baseY - H * 0.55, H * 0.9);
      fl.addColorStop(0, "rgba(" + EMERALD + "," + 0.16 * settle + ")");
      fl.addColorStop(1, "rgba(" + EMERALD + ",0)");
      ctx.fillStyle = fl; ctx.fillRect(0, 0, w, h);
    }
    vignette(ctx, w, h, 0.58);
  }

  window.SCENES = { hero: hero, builder: builder, closer: closer };
})();
