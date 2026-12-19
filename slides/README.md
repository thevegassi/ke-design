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
| `CompareSlide.html` | White or navy | Two columns of rows under icon headings — oxford-blue rows on white, glass on navy |
| `PackagesSlide.html` | Navy gradient | Four glass panels with lime package names + a full-width custom row |
| `StatementSlide.html` | Navy gradient | One lime statement |
| `ContactSlide.html` | Navy gradient | Handles on glass rows and the closing URL |
| `PhotoIntroSlide.html` | White + photo | Section intro — title, two-column intro, full-bleed cobalt `mono` photo band (English deck) |
| `MosaicSlide.html` | White | Audience — light card with oxford-blue chips beside a mosaic of `mono` photo tiles (English deck) |
| `SplitNavySlide.html` | Navy + photo | Split — lime title, outlined rows, `mono` photo with a lime trace line (2025 deck) |
| `SplitLimeSlide.html` | Lime + photo | Split — oxford-blue rows, `lime`-tinted photo (2025 deck) |
| `SplitPaleSlide.html` | Pale lime + photo | Split — `#DEFF66` rows, `mono` photo (2025 deck) |
| `AboutSlide.html` | White | Who we are — title and intro, bento of navy cards with lime Huge icons |
| `MissionSlide.html` | White + photo | White text half with oxford-blue rows (with captions) + duotone photo half |
| `PhotoBandSlide.html` | White + photo | Title over a full-width duotone band with a lime headline |

**Principle.** The English deck is the reference for the language — Nunito Sans, colour, header, navy cards on white, glass on navy, lime accents — but applying it to every slide makes a deck monotonous. Alternate white and navy slides, and mix English-deck blocks with the 2025 deck's strongest layouts. Keep violet to a minimum.

**Where each decision comes from.** The English deck is the base of the style. The 2025 Russian deck ("новая преза") is the same generation and contributes three things, used with care; the older general deck and the Key Records decks are a previous generation and are not used.

| From the English deck (the base) | From the 2025 deck |
| --- | --- |
| Navy gradient (`--surface-deck`) as the working ground, tiled-mark watermark at 12%, soft lime glow | Navy-duotone photography in half-frame splits and full-width bands, lime headline over the photo |
| Every list, figure and table on glass: `GlassRow` rows, `GlassPanel` tiles, 16px radius, 10px apart | Outlined handle pill in the header (replaces the faint URL line) |
| | White slides for mission and comparison — their blocks re-set as solid oxford-blue rows (`ground="light"`) instead of pastel blue and violet |
| Lime uppercase titles, lime figures and lime icons on navy | Duotone half-frame split (mission) and the two-column comparison layout |
| White slides with a bento of navy gradient cards (`NavyCard`): lime uppercase title, white copy, 240px lime Huge icon | |
| Cover: KEY / ENTERTAINMENT at 233px with the Pattern 3 band | |
| Section label + zero-padded folio in the header | |

**Photo treatments, combined.** Both decks share the cobalt monotone (`Photo treatment="mono"`, pixel-matched): the English deck runs it as full-bleed bands and mosaics on white, the 2025 deck as the photo half of a split. The 2025 deck adds the deep navy `duotone` with blur, fade and a lime headline (statement bands) and the `lime` monotone beside a lime panel. Use one treatment per slide; alternate band, mosaic and split across a deck.

**Not taken from the 2025 deck:** pastel package cards, the periwinkle bento on tropical indigo, lavender and light-blue chips, the blue audience ramp, pastel comparison cards — violet is kept to a minimum. Its content (mission, figures, PR comparison, packages) is re-set in the English language above.

| Where they disagreed | Resolution |
| --- | --- |
| Typeface: Inter vs Nunito Sans | **Nunito Sans** — the only face the brandbook declares, tracked `-0.03em`. |
| Title: 48px sentence case vs 80px uppercase | **ExtraBold 80px uppercase** at y=200 — lime on navy, oxford blue on white. |
| Lists: glass rows vs pastel chips | **Glass rows** on navy, **oxford-blue rows** on white; 32px in 30px padding. |
| Figures and packages: glass vs pastel bento / tint cards | **Glass panels** on navy with lime figures and names. |
| Header: faint URL above label + folio vs handle pill | Label + folio (optional) followed by the handle pill, logo in the approved pair for the ground. |
