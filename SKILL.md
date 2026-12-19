---
name: key-entertainment-design
description: Use this skill to generate well-branded interfaces and assets for Key Entertainment (Key Music Company / Key Records), an independent full-cycle music label, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. Source repository — https://github.com/thevegassi/ke-design.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Start here: `readme.md` (brand context, content fundamentals, visual foundations, iconography), then `styles.css` → `tokens/` for the token values, `components/` for the primitives, `slides/` for deck templates, and `ui_kits/` for full-surface recreations.

Three things to get right before you draw anything:
1. **Pick one type system.** Nunito Sans, with Manrope only for long body paragraphs (brandbook, social), or Inter tracked −0.05em (presentation deck — Nunito Sans is an acceptable substitute for Inter on request). Never mix them in one artefact.
2. **Lime is an accent.** `#D3FF33` fills pills, tiles and titles-on-dark — never a body-copy ground, never white type on top.
3. **For Instagram or YouTube work, read "Instagram & YouTube — observed layout patterns" in `readme.md` first.** `PostFrame` and `MediaFrame` each model one layout among several genuinely different ones found in the source file — match the brief to the closest real pattern rather than defaulting to those two components.
