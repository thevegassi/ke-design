---
name: key-entertainment-design
description: Use this skill to generate well-branded interfaces and assets for Key Entertainment (Key Music Company / Key Records), an independent full-cycle music label, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. Source repository — https://github.com/thevegassi/ke-design.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Start here: `readme.md` — the brandbook's rules (logo pairs, clear space, alternative versions, misuse, quoted verbatim), colour, type, grids, formats, brand carriers, decks, website. Then `tokens/` for values, `components/` for primitives, and the kit that matches the job:

| Job | Go to |
| --- | --- |
| Presentation | `slides/` — one deck system on the English deck (Nunito Sans, 60px grid, navy gradient, `DeckHeader`) |
| Website or landing page | `ui_kits/website/` |
| Poster, roll-up, banner, sticker, avatar | `ui_kits/formats/` (Posters & banners) |
| Release cover, video frame, end card | `ui_kits/formats/` (Release covers, Video frames) |
| Business card, badge, letterhead, merch, signage | `ui_kits/formats/` (Print & stationery) + readme "Brand carriers" |
| Instagram, YouTube | `ui_kits/social/` + readme "Instagram & YouTube" |

Rules to get right before drawing anything:
1. **Logo in an approved pair only** — the mark and wordmark often differ: navy mark + `#030A16` wordmark on white, lime or indigo; lime mark + white on oxford blue; indigo mark + white on near-black; monochrome on photos and in one-colour print. Clear space 1/3 of the logo height. No distortion, re-set type, transparency, off-palette colour, shadow or outline.
2. **Type:** Nunito Sans everywhere; Manrope only for long reading copy; IBM Plex Sans only inside the Kazakh `TaglineLockup`. Decks track `-0.03em`.
3. **Lime is an accent** — pills, buttons, covers, headlines on dark or photo grounds; never a body-copy ground, never white type on it.
4. **Photos always carry a treatment** (`Photo`: scrim, duotone, blur + scrim). The repo ships only a placeholder photo; use the label's own photography.
5. **Release covers** carry only the compact mark (~5% of the edge), never the full logo.
6. **Signature devices** (readme "Signature devices", `ui_kits/social/gallery.html`): cut-outs, B&W into black, outlined type and word walls, tickers, swash, sticker stacks, highlight bars, mock-ups, split panels with tinted photos (`mono`, `duotone`, `lime`, `bw`). One device per artwork beyond logo and title.
7. **Lists, figures, tables and packages** are `GlassRow` / `GlassPanel`: glass on navy, solid oxford blue on white (`ground="light"`), lime titles and figures — never pastel cards, bento grids, tinted tables or coloured chips. On white, bento blocks are `NavyCard`s. Alternate white and navy; the English deck is the reference, not a template for every slide. Violet (tropical indigo, periwinkle, lavender) is kept to a minimum.
