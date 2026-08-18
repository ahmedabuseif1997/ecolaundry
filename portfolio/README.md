# AHMED ABOUSEIF — cinematic scroll portfolio

Award-style one-pager: pinned scroll stages, a 360° hero orbit scrubbed
by scroll on a `<canvas>`, kinetic condensed typography, count-up stats,
sequential pillar reveals, hover-motion work cards, Lenis smooth scroll,
film grain. Ink black / emerald / cream. Zero external requests — fonts
and Lenis are vendored.

## Run
    cd portfolio && python3 -m http.server 4173
    → http://localhost:4173

## Edit your content
Everything lives in **`js/config.js`**: stats (placeholder numbers —
replace with your real ones), the 3 project cards, CTA buttons
(WhatsApp number is a placeholder), social links.

## The three cinematic clips
The site ships with procedural canvas cinematics standing in for the
three Seedance 2.0 clips (hero orbit / the builder / the closer) —
generation was blocked by Higgsfield credits at build time. See
`scripts/GENERATE-CLIPS.md` for the exact prompts + settings, and
`scripts/extract-frames.sh` to wire the real footage in. The scrub
engine is identical either way.
