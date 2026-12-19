---
name: key-entertainment-design
description: Use this skill to design anything for Key Entertainment, a music label — presentations, websites and landing pages, Instagram posts and stories, YouTube thumbnails, posters, banners, release covers, video frames, stationery — as HTML artifacts or production code. Contains the brand rules, tokens, fonts, logo and pattern assets, React components and ready templates.
user-invocable: true
---

Read `readme.md` first, then explore the other files.
For visual artifacts (slides, posters, mocks, prototypes), copy the assets you need and build static HTML files the user can open. For production code, copy assets and tokens and follow the rules here.
If the skill is invoked without a brief, ask what the user wants to make, ask a few questions, and work as the brand's designer, delivering HTML artifacts or production code as needed.

`readme.md` holds the rules: logo pairs, clear space, alternative versions and misuse (brandbook text quoted verbatim), colour, type, grids, formats, photography, signature devices, slides, website. Then `tokens/` for values, `components/` for primitives, and the kit that matches the job:

| Job | Go to |
| --- | --- |
| Presentation | `slides/` (Nunito Sans, 60px grid, `DeckHeader`, alternating white and navy slides) |
| Website or landing page | `ui_kits/website/` |
| Poster, roll-up, banner, sticker, avatar | `ui_kits/formats/` (Posters & banners) |
| Release cover, video frame, end card | `ui_kits/formats/` (Release covers, Video frames) |
| Business card, badge, letterhead, merch, signage | `ui_kits/formats/` (Print & stationery) + readme "Brand carriers" |
| Instagram, YouTube | `ui_kits/social/` (`gallery.html`) + readme "Instagram & YouTube" |

Rules to get right before drawing anything:
1. **Logo in an approved pair only** — the mark and wordmark often differ: navy mark + `#030A16` wordmark on white, lime or indigo; lime mark + white on oxford blue; indigo mark + white on near-black; monochrome on photos and in one-colour print. Clear space 1/3 of the logo height. No distortion, other typefaces, transparency, off-palette colour, shadow or outline.
2. **Type:** Nunito Sans everywhere; Manrope only for long reading copy; IBM Plex Sans only inside the Kazakh `TaglineLockup`. Slides track `-0.03em`.
3. **Palette:** white, oxford blue / navy, lime, neutrals. Lime is an accent — never a body-copy ground, never white type on it. Violet (tropical indigo, periwinkle, lavender) is kept to a minimum.
4. **Photos always carry a treatment** (`Photo`: `mono`, `duotone`, `lime`, `bw`, scrims). Use the label's own photography; the repo ships placeholders only.
5. **Release covers** carry only the compact mark (~5% of the edge), never the full logo.
6. **Signature devices** (readme "Signature devices"): cut-outs, B&W into black, outlined type and word walls, tickers, swash, sticker stacks, highlight bars, mock-ups, split panels with tinted photos. One device per artwork beyond logo and title.
7. **Blocks:** lists, figures, tables and packages are `GlassRow` / `GlassPanel` — glass on navy, solid oxford blue on white; bento blocks on white are `NavyCard`s. Never pastel cards, tinted tables or coloured chips. Alternate white and navy; vary layouts across a deck.
