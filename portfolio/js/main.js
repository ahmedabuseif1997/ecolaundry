/* ════════════════════════════════════════════════════════════════
   ENGINE — Lenis smooth scroll + canvas scrub orchestration.
   The hero/builder/closer stages are pinned; scroll progress inside
   each stage drives its FramePlayer (real frames or procedural).
   ════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const lerp = (a, b, n) => a + (b - a) * n;
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* diagnostics for automated verification */
  const DIAG = (window.__scrub = { hero: 0, heroFrame: 0, builder: 0, closer: 0, draws: 0, fps: 0, mode: {} });

  /* ── FramePlayer: draws a clip onto a canvas at progress p ──── */
  class FramePlayer {
    constructor(canvas, name, cfg) {
      this.canvas = canvas;
      this.name = name;
      this.cfg = cfg;
      this.ctx = canvas.getContext("2d");
      this.frames = null;         // Image[] when mode === "sequence"
      this.current = -1;          // smoothed frame pointer
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      this.resize();
      DIAG.mode[name] = cfg.mode;
    }
    resize() {
      const r = this.canvas.getBoundingClientRect();
      this.w = Math.max(1, Math.round(r.width));
      this.h = Math.max(1, Math.round(r.height));
      /* real frames render at device resolution; procedural scenes at
         0.72x internal scale — the blur-heavy glow pipeline stays fast
         and the film-grain look hides the upscale */
      const rs = this.cfg.mode === "sequence" ? this.dpr : Math.min(this.dpr, 1) * 0.72;
      this.canvas.width = Math.round(this.w * rs);
      this.canvas.height = Math.round(this.h * rs);
      this.ctx.setTransform(rs, 0, 0, rs, 0, 0);
      this.current = -1; // force redraw
    }
    /* preload real frames; report progress via cb(0..1) */
    async load(cb) {
      if (this.cfg.mode !== "sequence") { cb(1); return; }
      const man = await (await fetch(this.cfg.dir + "/manifest.json")).json();
      const pad = man.pad || 4;
      const names = Array.from({ length: man.count }, (_, i) =>
        this.cfg.dir + "/" + man.pattern.replace("#", String(i + 1).padStart(pad, "0")));
      let done = 0;
      this.frames = await Promise.all(names.map((src) => new Promise((res) => {
        const img = new Image();
        img.onload = img.onerror = () => { cb(++done / names.length); res(img); };
        img.src = src;
      })));
    }
    draw(p, t) {
      if (this.frames && this.frames.length) {
        const target = p * (this.frames.length - 1);
        /* exponential smoothing = buttery scrub, no frame snapping */
        this.current = this.current < 0 ? target : lerp(this.current, target, REDUCED ? 1 : 0.28);
        if (Math.abs(this.current - target) < 0.02) this.current = target;
        const idx = Math.round(this.current);
        if (idx === this._last && !this._dirty) return idx;
        this._last = idx; this._dirty = false;
        const img = this.frames[idx];
        const s = Math.max(this.w / img.naturalWidth, this.h / img.naturalHeight); // cover
        const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
        this.ctx.drawImage(img, (this.w - dw) / 2, (this.h - dh) / 2, dw, dh);
        DIAG.draws++;
        return idx;
      }
      /* procedural: smooth the progress itself */
      this.current = this.current < 0 ? p : lerp(this.current, p, REDUCED ? 1 : 0.22);
      if (Math.abs(this.current - p) < 0.0006) this.current = p;
      window.SCENES[this.cfg.scene || this.name](this.ctx, this.w, this.h, clamp01(this.current), t);
      DIAG.draws++;
      return Math.round(this.current * 519);
    }
  }

  /* ── build config-driven DOM ────────────────────────────────── */
  function buildDOM() {
    const C = window.SITE;
    $("#stats-grid").innerHTML = C.stats.map((s) =>
      '<div class="stat"><div class="stat-value"><span class="num" data-n="' + s.value +
      '">0</span><span class="suffix">' + s.suffix + '</span></div><div class="stat-label">' +
      s.label + "</div></div>").join("");
    $("#work-cards").innerHTML = C.projects.map((p, i) =>
      '<article class="work-card"><span class="wc-index">PROJECT 0' + (i + 1) +
      '</span><span class="wc-arrow">↗</span><h3 class="wc-title">' + p.title +
      '</h3><p class="wc-pitch">' + p.pitch + "</p></article>").join("");
    $("#finale-title").innerHTML = C.finale.title.split(" ").map((word) => {
      const em = word.startsWith("*");
      const clean = word.replace(/\*/g, "");
      return '<span class="fw"><span>' + (em ? "<em>" + clean + "</em>" : clean) + "</span></span>";
    }).join(" ");
    $("#finale-actions").innerHTML = C.finale.actions.map((a) =>
      '<a class="btn ' + (a.solid ? "btn-solid" : "btn-ghost") + '" href="' + a.href +
      '" target="_blank" rel="noopener">' + a.label + "</a>").join("");
    $("#foot-socials").innerHTML = C.socials.map((s) =>
      '<a href="' + s.href + '" target="_blank" rel="noopener">' + s.label + "</a>").join("");
    $("#year").textContent = new Date().getFullYear();
    /* hero letters */
    $$(".ht-line").forEach((line, li) => {
      line.innerHTML = line.dataset.word.split("").map((ch, i) =>
        '<span class="l" style="transition-delay:' + (0.35 + li * 0.28 + i * 0.05) + 's">' + ch + "</span>").join("");
    });
  }

  /* ── film grain (tiled noise, stepped refresh) ──────────────── */
  function startGrain() {
    const c = $("#grain"), ctx = c.getContext("2d"), T = 128;
    const tiles = Array.from({ length: 6 }, () => {
      const t = document.createElement("canvas"); t.width = t.height = T;
      const tc = t.getContext("2d"), d = tc.createImageData(T, T);
      for (let i = 0; i < d.data.length; i += 4) {
        const v = Math.random() * 255;
        d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255;
      }
      tc.putImageData(d, 0, 0); return t;
    });
    let f = 0;
    const size = () => { c.width = innerWidth / 2; c.height = innerHeight / 2; };
    size(); addEventListener("resize", size);
    (function loop() {
      if (!REDUCED) {
        const pat = ctx.createPattern(tiles[f = (f + 1) % tiles.length], "repeat");
        ctx.fillStyle = pat; ctx.fillRect(0, 0, c.width, c.height);
      }
      setTimeout(() => requestAnimationFrame(loop), 90);
    })();
  }

  /* ── stat count-up ──────────────────────────────────────────── */
  function countUp(el) {
    const end = +el.dataset.n, t0 = performance.now(), D = 1600;
    (function tick(now) {
      const p = clamp01((now - t0) / D), e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(end * e).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  /* ── main ───────────────────────────────────────────────────── */
  async function init() {
    buildDOM();
    startGrain();

    /* stage metrics */
    const stages = $$(".stage").map((el) => {
      const name = el.dataset.scene;
      el.style.height = el.dataset.length + "vh";
      return { el, name, player: new FramePlayer($(".scene-canvas", el), name, window.SITE.clips[name]), top: 0, len: 1 };
    });
    const measure = () => stages.forEach((s) => {
      const r = s.el.getBoundingClientRect();
      s.top = r.top + window.scrollY;
      s.len = Math.max(1, s.el.offsetHeight - innerHeight);
      s.player.resize();
    });
    measure();
    addEventListener("resize", measure);

    /* preload sequences behind the loader */
    const fill = $(".loader-fill"), pct = $(".loader-pct");
    const per = new Array(stages.length).fill(0);
    const report = () => {
      const p = per.reduce((a, b) => a + b, 0) / stages.length;
      fill.style.width = p * 100 + "%";
      pct.textContent = String(Math.round(p * 100)).padStart(3, "0");
    };
    await Promise.all(stages.map((s, i) => s.player.load((p) => { per[i] = p; report(); })));
    await document.fonts.ready;
    report();

    /* Lenis smooth scroll */
    const lenis = new Lenis({ duration: 1.15, smoothWheel: !REDUCED, lerp: 0.09 });
    window.__lenis = lenis;

    /* HUD + hero DOM hooks */
    const hudDeg = $(".hud-deg"), hudThumb = $(".hud-thumb"), hudTrack = $(".hud-track");
    const frameMeta = $(".hero-framecount");
    const heroCopy = $(".hero-copy");
    const htLines = $$(".ht-line");
    const pillars = $$(".pillar");
    const cards = $$(".work-card");
    const finaleTitle = $("#finale-title");
    const docH = () => document.documentElement.scrollHeight - innerHeight;

    /* stats observer */
    const statObs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !e.target.classList.contains("on")) {
        e.target.classList.add("on");
        countUp($(".num", e.target));
      }
    }), { threshold: 0.4 });
    $$(".stat").forEach((el) => statObs.observe(el));
    new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && finaleTitle.classList.add("on")),
      { threshold: 0.5 }).observe(finaleTitle);

    /* frame clock */
    let frames = 0, fpsT = performance.now();
    function raf(time) {
      lenis.raf(time);
      const y = window.scrollY;
      const t = time * 0.06; // scene ambient clock

      for (const s of stages) {
        const raw = clamp01((y - s.top) / s.len);
        /* only draw stages near the viewport */
        const r = s.el.getBoundingClientRect();
        if (r.bottom < -innerHeight || r.top > innerHeight * 2) { DIAG[s.name] = raw; continue; }
        const frame = s.player.draw(raw, t);
        DIAG[s.name] = raw;

        if (s.name === "hero") {
          DIAG.heroFrame = frame;
          const deg = Math.round(s.player.current >= 0 ? clamp01(s.player.current) * 360 : raw * 360);
          hudDeg.textContent = String(deg).padStart(3, "0") + "°";
          frameMeta.textContent = "F " + String(frame).padStart(3, "0");
          /* kinetic type: tracking expands + copy recedes as orbit begins */
          const k = clamp01(raw * 2.4);
          heroCopy.style.opacity = String(1 - k * 0.92);
          heroCopy.style.transform = "scale(" + (1 + k * 0.14) + ") translateY(" + (-k * 5) + "vh)";
          htLines.forEach((l) => { l.style.letterSpacing = (k * 0.22) + "em"; });
        }
        if (s.name === "builder") {
          const idx = Math.min(2, Math.floor(raw * 3.4));
          pillars.forEach((el, i) => {
            el.classList.toggle("on", raw > 0.04 && i <= idx);
            el.classList.toggle("dim", raw > 0.04 && i < idx);
          });
        }
        if (s.name === "closer") {
          cards.forEach((el, i) => el.classList.toggle("on", raw > 0.18 + i * 0.16));
        }
      }

      /* global HUD thumb */
      const gp = clamp01(y / Math.max(1, docH()));
      hudThumb.style.top = gp * (hudTrack.offsetHeight - hudThumb.offsetHeight) + "px";

      frames++;
      if (time - fpsT >= 1000) { DIAG.fps = frames; frames = 0; fpsT = time; }
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    document.body.dataset.state = "ready";
  }

  document.readyState === "loading" ? addEventListener("DOMContentLoaded", init) : init();
})();
