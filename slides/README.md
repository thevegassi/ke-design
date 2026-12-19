# Slide templates

All templates are authored at true 1920×1080 and scaled for preview; render with `scale={1}` for export. `Slides.jsx` holds the navy slides and the comparison and packages layouts; `DeckSlides.jsx` the white, photo and split slides.

| File | Ground | Layout |
| --- | --- | --- |
| `TitleSlide.html` | White | Cover — KEY / ENTERTAINMENT at 233px, tagline, Pattern 3 band |
| `AboutSlide.html` | White | Who we are — title and intro, bento of navy cards with lime icons |
| `PhotoBandSlide.html` | White + photo | Title over a full-width duotone band with a lime headline |
| `PhotoIntroSlide.html` | White + photo | Section intro — title, two-column intro, full-bleed `mono` photo band |
| `MosaicSlide.html` | White | Audience — light card with oxford-blue chips beside a mosaic of `mono` photo tiles |
| `MissionSlide.html` | White + photo | Text half with oxford-blue rows (with captions) + duotone photo half |
| `CompareSlide.html` | White or navy | Two columns of rows under icon headings — oxford-blue rows on white, glass on navy |
| `ChapterSlide.html` | Navy | Chapter divider — lime number, white title, inventory line |
| `ListSlide.html` | Navy | Content page — lime title over glass rows |
| `ServicesSlide.html` | Navy | Four services — glass panels with a lime icon |
| `StatSlide.html` | Navy | Lime figures on glass panels + optional side list of glass rows |
| `PackagesSlide.html` | Navy | Four glass panels with lime package names + a full-width custom row |
| `SplitNavySlide.html` | Navy + photo | Split — lime title, outlined rows, `mono` photo with a lime trace line |
| `SplitLimeSlide.html` | Lime + photo | Split — oxford-blue rows, `lime`-tinted photo |
| `SplitPaleSlide.html` | Pale lime + photo | Split — `#DEFF66` rows, `mono` photo |
| `StatementSlide.html` | Navy | One lime statement |
| `ContactSlide.html` | Navy | Handles on glass rows and the closing URL |

## Rules

- **Typeface:** Nunito Sans, tracked `-0.03em` (cover words `-0.05em`).
- **Grid:** 60px margins; running header at y=60; title ExtraBold 80px uppercase at y=200; content from y≈316.
- **Header:** `DeckHeader` — logo in the approved pair for the ground, optional section label + zero-padded folio, outlined handle pill.
- **Rhythm:** alternate white and navy slides and vary the layout — cover, about bento, band, mosaic, split, list, figures, statement. Never a run of identical dark slides.
- **Navy slides:** `--surface-deck` gradient, tiled-mark watermark at 12%, one soft lime glow in a corner; lime titles, figures and icons; lists as `GlassRow`, tiles as `GlassPanel`.
- **White slides:** oxford-blue titles; blocks as `NavyCard` bento or oxford-blue `GlassRow`s; photos as `mono` bands and mosaics.
- **Split slides:** half text panel (navy, lime or pale lime), half tinted photo; the handle pill sits on the photo in lime.
- **Photos:** one treatment per slide — `mono` for bands, mosaics and navy/pale splits, `lime` beside a lime panel, `duotone` + fade for statement bands with a lime headline.
- **Blocks:** 16px radius, 10px apart; rows 32px type in 30px padding; panels 40px padding. No pastel or violet cards, no tinted tables, no coloured chip ramps.
