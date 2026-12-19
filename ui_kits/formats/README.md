# Formats kit

Every non-social format the brand file defines, at true pixel size, built from the design-system components. Open `index.html` over HTTP (e.g. `python3 -m http.server` from the repo root).

| Format | Size | Construction |
| --- | --- | --- |
| Vertical poster | 1088 × 1793 (85 × 140 roll-up proportion) | Oxford blue + Pattern 2 (`pattern-2-navy.svg`), horizontal logo lime/white 109px tall centred at the top, Kazakh tagline 116.7px left-aligned at x=137, Instagram glyph + domain 48.5px centred at y=1548 |
| Wide banner | 1920 × 768 | Oxford blue + Pattern 2, lime mark 226px + two-line tagline 88.5px, gap 74px, the group centred |
| Tagline sticker | 1000 × 1000 | `--surface-sticker` gradient, tagline 114.6px with "key" in white, at 90/245 |
| Avatar | 1080 × 1080 | White, oxford-blue mark at 45% of the edge, centred |
| Release cover | 3000 × 3000 | Artist artwork; the label's compact mark at ~5% of the edge, centred 10% from the top or bottom-right 5% in |
| Release video frame | 1920 × 1080 | White, Pattern 3 in off-white bleeding off the left, cover 600px (radius 60) at 130/240, horizontal logo 82.7px at 914/336 |
| Video end card | 1920 × 1080 | White, `StreamingCard` at native size, centred |

Scale any print format proportionally: keep the ratios (logo width ≈ 38% of the poster width, tagline size ≈ 10.7% of it, 136px side inset ≈ 12.5%).
