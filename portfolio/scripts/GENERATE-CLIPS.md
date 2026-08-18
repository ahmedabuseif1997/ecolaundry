# Generating the three Seedance 2.0 clips (Higgsfield)

Blocked at build time by credits: **Seedance 2.0, std, 1080p, 16:9, 8s,
no audio = 72 credits/clip (216 total; fast/720p = 28/clip, 84 total)**
against a balance of 10 credits on the free plan. Top up, then generate
with the prompts below — passing Hossam's photo as `image_references` on
EVERY clip so the face stays consistent.

Settings for all three: model `seedance_2_0`, mode `std`, 1080p, 16:9,
duration 8, generate_audio false, identity photo as `image_references`.

**Wardrobe lock (append to every prompt):** the same man as the reference
image, identical wardrobe in all clips: black t-shirt under a dark
overshirt. No hat, no glasses changes, no wardrobe variation.

## 1 · HERO ORBIT
> A confident man stands perfectly still at the center of an infinite
> black-void studio, arms crossed, feet shoulder-width apart. Deep
> emerald green rim lighting carves his silhouette from the darkness;
> a faint emerald ring of light glows on the black floor beneath him.
> The camera performs one single slow, perfectly smooth 360-degree
> orbit around him at chest height, completing exactly one full
> revolution. He never moves. Cinematic, moody, subtle atmospheric
> haze, film grain. [+ wardrobe lock]

## 2 · THE BUILDER
> The same man sits at a dark minimalist desk in a black-void room,
> surrounded by floating holographic emerald-green screens showing
> driver-training dashboards, route maps and performance charts. He
> studies them calmly, occasionally reaching toward one. The camera
> executes a single slow cinematic push-in from wide to medium shot.
> Emerald screen-light on his face, black background, atmospheric
> haze, film grain. [+ wardrobe lock]

## 3 · THE CLOSER
> The same man walks slowly and confidently straight toward the camera
> down a long dark gallery corridor lined on both walls with glowing
> emerald screens. As he reaches the camera he stops and settles into
> a hero pose, arms crossed, chin slightly raised. One-point
> perspective, emerald reflections on a polished black floor,
> cinematic dolly-back that stops as he stops, film grain.
> [+ wardrobe lock]

## Wiring the clips into the site
1. Download the three MP4s next to this repo.
2. `./scripts/extract-frames.sh hero.mp4 hero` (repeat for builder/closer).
3. In `js/config.js`, flip each clip's `mode` to `"sequence"`.
4. Reload — the scroll scrub now drives the real footage.
