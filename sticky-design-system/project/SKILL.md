---
name: sticky-design
description: Use this skill to generate well-branded interfaces and assets for Sticky (the retail loyalty/messaging platform whose admin is "SparkHub" and customer surface is "Sticky Cards"), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. Load `colors_and_type.css` to get the tokens for free, and copy images out of `assets/` rather than re-drawing brand marks as SVG.

If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand. The production stack is React + TypeScript + Tailwind v4 + shadcn/ui + Lucide icons + Geist; the primary color is `oklch(55.91% 0.1882 25.33)` (Sticky orange); the app shell is a floating sidebar plus a 12px-rounded white canvas on a cool-gray page.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions (product surface — admin / PWA / marketing? specific screen? variations?), and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Key rules:
- Never invent a gradient; the brand is flat orange on flat gray.
- Never redraw the wordmark or spark — use `assets/sticky-logo.png` and `assets/sticky-mark.png`.
- Lucide icons only, at `size-4` inline.
- Copy is direct, operator-voice, Title Case nav, sentence case body, no emoji in-product.
