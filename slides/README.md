# Slide templates

One deck system for every Key Entertainment presentation, built on the brand's English deck with two additions from its 2025 Russian deck. All templates are authored at true 1920×1080 and scaled for preview; render with `scale={1}` for export.

## The deck (`Slides.jsx` navy slides · `DeckSlides.jsx` photo slides)

| File | Ground | Type |
| --- | --- | --- |
| `TitleSlide.html` | White | Cover — KEY / ENTERTAINMENT at 233px, tagline, Pattern 3 band |
| `ChapterSlide.html` | Navy gradient | Chapter divider — lime number, white title, inventory line |
| `ListSlide.html` | Navy gradient | Content page — lime title over glass rows |
| `ServicesSlide.html` | Navy gradient | Four business lines — glass panels with a lime Huge-icons glyph |
| `StatSlide.html` | Navy gradient | Lime figures on glass panels + optional side list of glass rows |
| `CompareSlide.html` | Navy gradient | Two columns of glass rows under lime icons and white headings |
| `PackagesSlide.html` | Navy gradient | Four glass panels with lime package names + a full-width custom row |
| `StatementSlide.html` | Navy gradient | One lime statement |
| `ContactSlide.html` | Navy gradient | Handles on glass rows and the closing URL |
| `MissionSlide.html` | Navy + photo | Navy text half with glass rows (with captions) + duotone photo half |
| `PhotoBandSlide.html` | White + photo | Title over a full-width duotone band with a lime headline |

**Where each decision comes from.** The English deck is the base of the style. The 2025 Russian deck ("новая преза") is the same generation and contributes two things; the older general deck and the Key Records decks are a previous generation and are not used.

| From the English deck (the base) | From the 2025 deck |
| --- | --- |
| Navy gradient (`--surface-deck`) as the working ground, tiled-mark watermark at 12%, soft lime glow | Navy-duotone photography in half-frame splits and full-width bands, lime headline over the photo |
| Every list, figure and table on glass: `GlassRow` rows, `GlassPanel` tiles, 16px radius, 10px apart | Outlined handle pill in the header (replaces the faint URL line) |
| Lime uppercase titles, lime figures and lime icons on navy | |
| Cover: KEY / ENTERTAINMENT at 233px with the Pattern 3 band | |
| Section label + zero-padded folio in the header | |

**Not taken from the 2025 deck:** pastel package cards, the periwinkle bento on tropical indigo, list chips on light grounds and the blue audience ramp, pastel comparison cards. Its content (mission, figures, PR comparison, packages) is re-set in the English language above.

| Where they disagreed | Resolution |
| --- | --- |
| Typeface: Inter vs Nunito Sans | **Nunito Sans** — the only face the brandbook declares, tracked `-0.03em`. |
| Title: 48px sentence case vs 80px uppercase | **ExtraBold 80px uppercase** at y=200 — lime on navy, oxford blue on white. |
| Lists: glass rows vs pastel chips | **Glass rows** on navy, 32px in 30px padding. |
| Figures and packages: glass vs pastel bento / tint cards | **Glass panels** on navy with lime figures and names. |
| Header: faint URL above label + folio vs handle pill | Label + folio (optional) followed by the handle pill, logo in the approved pair for the ground. |
