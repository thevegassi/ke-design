# Slide templates

One deck system for every Key Entertainment presentation, reconciled from the brand's English deck and its 2025 Russian deck, plus one document style for proposals. All templates are authored at true 1920×1080 and scaled for preview; render with `scale={1}` for export.

## The deck (`Slides.jsx` dark slides · `DeckSlides.jsx` light, indigo and photo slides)

| File | Ground | Type |
| --- | --- | --- |
| `TitleSlide.html` | White | Cover — KEY / ENTERTAINMENT at 233px, tagline, Pattern 3 band |
| `ChapterSlide.html` | Navy gradient | Chapter divider — lime number, white title, inventory line |
| `ListSlide.html` | Navy gradient | Content page — lime title over glass rows |
| `ServicesSlide.html` | Navy gradient | Four business lines, one Huge-icons glyph each |
| `StatSlide.html` | Navy gradient | Lime figures on glass |
| `StatementSlide.html` | Navy gradient | One lime statement |
| `ContactSlide.html` | Navy gradient | Handles and closing URL |
| `MissionSlide.html` | White + photo | Text half + duotone photo half, audience chips on the blue ramp |
| `PhotoBandSlide.html` | White + photo | Title over a full-width duotone band with a lime headline |
| `BentoStatsSlide.html` | Tropical indigo | Periwinkle bento of figures + side card with chips |
| `CompareSlide.html` | White | Two 30px-radius cards (blue-50 / blue-100) with list chips |

**How the two source decks were reconciled:**

| Decision | Rule |
| --- | --- |
| Typeface | **Nunito Sans** everywhere (the only face the brandbook declares), tracked `-0.03em`; replaces the English deck's Inter. |
| Grid | 60px margins, 1800px live width — shared by both decks. |
| Header | `DeckHeader`: 60px logo left in the approved pair for the ground; optional section label + folio; outlined `HandlePill` right. |
| Title | ExtraBold 80px uppercase at y=200 — lime on navy, oxford blue on white, white on tropical indigo. |
| Body / lists | Body 40px / 1.1; list rows 36px at 16px radius, 10px apart — `GlassRow` (white 5%) on navy, `ListChip` (lavender / blue tints) on light grounds. |
| Grounds | White, navy gradient, tropical indigo, lime (covers only), duotone photo. Max two per slide. |
| Logo | Lime mark + white wordmark on navy; navy mark + ink wordmark on white, lime and indigo. |
| Figures | Lime on navy (glass), oxford blue on periwinkle bento on indigo. |
| Icons | Huge-icons solid in cards and headings. |
| Photos | Navy duotone only. |

## Document style (`DeckSlides.jsx`)

| File | Type |
| --- | --- |
| `PackagesSlide.html` | Client segment: Manrope title, intro, four tier cards + custom card |

The brandbook grid (108px margins, title at 108/108), Manrope for long proposal copy, square-cornered tint cards, no shadows. Use it for proposals and commercial offers; use the deck for everything presented on screen.
