/* ════════════════════════════════════════════════════════════════
   SITE CONFIG — everything editable lives here.
   ▸ CLIPS: when the Seedance clips are generated, run
     scripts/extract-frames.sh and flip mode to "sequence".
   ▸ STATS / PROJECTS / SOCIALS: placeholder numbers & links —
     replace with your real ones.
   ════════════════════════════════════════════════════════════════ */

window.SITE = {

  /* ── the three cinematic sequences ───────────────────────────
     mode: "procedural"  → built-in canvas cinematics (placeholder)
     mode: "sequence"    → scroll-scrubs real frames from
                           assets/frames/<name>/manifest.json      */
  clips: {
    hero:    { mode: "procedural", dir: "assets/frames/hero"    },
    builder: { mode: "procedural", dir: "assets/frames/builder" },
    closer:  { mode: "procedural", dir: "assets/frames/closer"  },
  },

  /* ── stats strip (PLACEHOLDERS — put your real numbers here) ── */
  stats: [
    { value: 1200, suffix: "+", label: "DRIVERS TRAINED" },
    { value: 15,   suffix: "",  label: "FLEET PARTNERS" },
    { value: 98,   suffix: "%", label: "FIRST-TIME PASS RATE" },
    { value: 10,   suffix: "+", label: "YEARS ON THE ROAD" },
  ],

  /* ── selected work (PLACEHOLDERS — your 3 best projects) ────── */
  projects: [
    { title: "Chauffeur Excellence Program",
      pitch: "A 6-week transformation that turns drivers into brand ambassadors." },
    { title: "Fleet Onboarding System",
      pitch: "A standardized training pipeline that gets new hires client-ready in days." },
    { title: "VIP Protocol Masterclass",
      pitch: "Discretion, security and five-star service for high-profile passengers." },
  ],

  /* ── finale ──────────────────────────────────────────────────
     Words wrapped in *asterisks* render in emerald outline.      */
  finale: {
    title: "LET'S RAISE YOUR FLEET'S *STANDARD*",
    actions: [
      { label: "BOOK A TRAINING", href: "mailto:ahmedabuseif1997@gmail.com", solid: true  },
      { label: "WHATSAPP ME",     href: "https://wa.me/0000000000",          solid: false },
    ],
  },

  /* ── footer socials (PLACEHOLDER links) ─────────────────────── */
  socials: [
    { label: "INSTAGRAM", href: "https://instagram.com/" },
    { label: "LINKEDIN",  href: "https://linkedin.com/" },
    { label: "YOUTUBE",   href: "https://youtube.com/" },
    { label: "TIKTOK",    href: "https://tiktok.com/" },
  ],
};
