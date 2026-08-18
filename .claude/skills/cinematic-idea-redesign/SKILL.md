---
name: Cinematic Idea Redesign
description: Turn a user's idea or an existing website/landing page into an original cinematic, premium 3D-scroll experience in a Swedish modern (Scandinavian) design language — a scroll-scrubbed journey with layered depth, parallax, pinned moments, and a progress HUD, rendered with clean minimal typography, generous whitespace, natural muted palettes, and understated functional polish — while preserving all real content, copy, data, features, routes, and functionality unchanged. Use this whenever the user wants a "cinematic," "3D scroll," "immersive scroll," "scrollytelling," or "premium redesign" of a landing page, marketing site, product page, or raw idea, or asks to make an existing site "feel more premium/cinematic" while keeping everything it already does working. Trigger even if they just describe a concept and want a website built around it in a cinematic style, or say things like "redesign this like a movie," "make scrolling feel like a journey," or "give this site more wow factor without changing the content." Do not use for backend/API work, content rewrites, or requests that explicitly ask to keep the current visual design or use a different, non-Scandinavian aesthetic.
---

# Cinematic Idea Redesign

Turn the user's idea or existing website into an original cinematic progression, rendered in a Swedish modern design language. Preserve the truth and product behaviour; redesign only the presentation unless explicitly instructed otherwise.

## Visual language: Swedish modern

The cinematic motion and staging are built on a Scandinavian design foundation, not a generic "premium dark UI" look. Every stage of the journey should read as calm, functional, and considered:

- **Palette**: light, natural, and muted — soft whites, warm greys, sand/linen tones, muted sage/blue/birch accents. Avoid neon, high-saturation, or heavy-black "tech" palettes; lighting transitions between stages should shift tone and warmth, not swing into loud color.
- **Typography**: clean, humanist sans-serif (or a restrained serif for headlines), generous line-height, confident whitespace. Let type and negative space carry hierarchy instead of decoration.
- **Materiality**: where imagery/texture is used, favor natural materials and textures (wood, linen, paper, soft fabric, light) over glossy/synthetic or sci-fi surfaces.
- **Motion**: parallax and transitions stay restrained and unhurried — Scandinavian minimalism is as much about what you leave out as what you add. Cinematic depth should feel serene, not spectacle-driven.
- **Functional honesty**: every element should look like it has a purpose (the HUD, the CTAs, the layout grid); avoid ornamental flourishes that don't serve the journey or usability.

Apply this language consistently across the color system, typography, lighting, and progress HUD defined in Step 2 below.

Presentation and truth are separable: everything the user actually said, sells, or built stays exactly as-is. What changes is how it *feels* to scroll through it. Treat this as directing a film adaptation of a book — the plot, facts, and characters don't change, only pacing, cinematography, and mood.

## Step 1: Creative Brief (only when needed)

When the user gives only an idea — no existing project, no clear requirements — do not begin designing immediately. Ask one concise, tailored Creative Brief containing only the unanswered questions that actually matter for this request (skip any already answered):

1. What must remain unchanged: content, data, features, routes, brand, or everything?
2. Who is the audience and what should they do on the website?
3. What existing website, codebase, URL, images, brand assets, or references are available?
4. Should I propose the cinematic journey metaphor, or do you have one in mind?
5. Is this for localhost preview only, or is deployment included?

If the user has already provided a project and clear requirements, skip the brief and inspect what's available first (see Step 2). Ask only the specific sub-questions that can't be answered from the project itself and would meaningfully change the result — don't re-ask things you can just go look at.

Once you have enough to proceed, briefly summarize the creative direction (the journey metaphor, stage breakdown, mood) before building, so the user can redirect before you invest in implementation.

## Non-negotiable protection rules

These hold regardless of how ambitious the visual redesign is:

- Treat all existing content as locked by default.
- Do not change, remove, rewrite, summarize, translate, reorder, or invent copy, numbers, claims, data, features, routes, logic, database structure, APIs, integrations, or status information.
- Do not deploy, alter production services, run database migrations, or make external changes unless explicitly authorized.
- Keep existing accessibility, localization, responsive behavior, and RTL layouts intact.
- Keep all existing functionality working.

If a cinematic effect would require compromising one of these (e.g., truncating copy to fit a pinned frame), redesign the layout to fit the real content — never trim the content to fit the layout.

## Step 2: Design approach

Create a cinematic, premium 3D-scroll experience based on the user's actual idea — not a generic template.

- **Derive the journey from the concept.** Read what the product/idea actually is and find its natural 4–6 stage narrative arc (e.g., a laundry service might move from "the mess" → "the pickup" → "the wash" → "the care" → "delivered fresh," while a SaaS analytics tool might move from "raw data" → "signal" → "insight" → "action"). Do not force generic themes such as ocean, space, or luxury unless they genuinely fit the concept.
- **Make scrolling feel like movement through that journey**: smooth scroll-scrub motion, layered depth, restrained parallax (depth, not distraction), pinned full-screen moments for key beats, lighting/color transitions between stages, and a strong, deliberate final frame.
- **Add a fixed progress HUD** meaningful to the concept (e.g., stage labels tied to the journey, not a generic percentage bar) — unless the user explicitly wants real data wired into it, it shows visual scroll progress only.
- **Mobile-first and reduced-motion-friendly.** Layouts must work cleanly on small screens, and anyone with `prefers-reduced-motion` should get a graceful, still-legible fallback instead of the full motion treatment.
- **Use real product assets faithfully.** If an image doesn't exist, use clear icons, abstract visuals, gradients, or labelled placeholders — never generate a visual and present it as if it were real product/customer evidence.
- **References inform craft, not content.** If the user supplies reference sites, take inspiration only from high-level qualities: pacing, depth, continuity, polish. Never copy their branding, copy, or exact composition.

## Step 3: Build workflow

1. Inspect the existing project: content structure, routes, current visual system, and behavior. (This repo has `eco-laundry`, `eco-clean`, and `eco-laundry-app` — confirm with the user which one is in scope if it's ambiguous, and check for an `Eco-Laundry-Project-Overview.pdf` or similar for source-of-truth content.)
2. Identify the existing content order and retain it — the redesign changes presentation, not information architecture, unless the user explicitly asks to restructure.
3. Define the cinematic narrative (the stage breakdown), color system, typography, lighting, motion language, and progress HUD concept, grounded in the idea and expressed through the Swedish modern visual language above.
4. Implement the visual redesign without changing the product's content or functionality. Prefer CSS/JS scroll-driven animation techniques (scroll-timeline, IntersectionObserver, or a lightweight scroll library already in the project) over anything that requires a backend or data change.
5. Preview locally unless the user has explicitly authorized deployment.
6. Verify: smooth scrolling, mobile responsiveness, keyboard usability, reduced-motion fallback, RTL/localized layouts (if the project has them), and that all pre-existing functionality still works.
7. Report what was visually redesigned, where it can be previewed, and what was verified.

## Completion checklist

Before declaring the work complete, confirm:

- [ ] All original content and factual claims remain unchanged.
- [ ] Existing features, routes, and interactions still work.
- [ ] Localization and RTL behavior are preserved (if applicable to this project).
- [ ] No production, database, API, or external changes were made without permission.
- [ ] The cinematic scroll journey works smoothly on desktop and mobile.
