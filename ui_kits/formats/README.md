# Formats kit

Non-social formats at true pixel size, built from the design-system components. Open `index.html` over HTTP (e.g. `python3 -m http.server` from the repo root).

| Format | Size | Construction |
| --- | --- | --- |
| Brand poster | 1088 × 1793 (85 × 140 roll-up proportion) | Oxford blue + Pattern 2 (`pattern-2-navy.svg`), horizontal logo lime/white 109px tall centred at the top, Kazakh tagline 116.7px left-aligned at x=137, Instagram glyph + handle 48.5px centred at y=1548 |
| Concert poster | 1088 × 1793 | `bw` photo into black, logo top-centre, Light kicker, lime artist, TOUR + outlined year, date line |
| Release poster | 1088 × 1793 | Navy-deep + Pattern 2 band, Light + Bold title, lime pill, `VinylMockup` |
| Wide banner | 1920 × 768 | Oxford blue + Pattern 2, lime mark 226px + two-line tagline 88.5px, gap 74px, the group centred |
| Split banner | 1920 × 768 | Lime panel + `lime` photo, or navy panel + `mono` photo with lime trace; rows in the panel |
| Announcement poster | 1240 × 1754 | White, Pattern 3 at 5%, bilingual title, `Sticker` stack |
| Tagline sticker | 1000 × 1000 | `--surface-sticker` gradient, tagline 114.6px with "key" in white, at 90/245 |
| Avatar | 1080 × 1080 | White, oxford-blue mark at 45% of the edge, centred |
| Release cover | 3000 × 3000 | Release artwork; the compact mark at ~5% of the edge, centred 10% from the top or bottom-right 5% in. Two constructions: dark cinematic + chrome lettering, misty landscape + thin tracked title |
| Release video frame | 1920 × 1080 | White, Pattern 3 in off-white bleeding off the left, cover 600px (radius 60) at 130/240, horizontal logo 82.7px at 914/336 |
| Premiere frame | 1920 × 1080 | `bw` photo into black, lime artist + white track, lime/white logo |
| Video end card | 1920 × 1080 | White, `StreamingCard` at native size, centred |
| Business card | 600 × 1080 (50 × 90 mm) | Front: Pattern 2 at 7%, handle, mark, e-mail; back: logo, name, role, contacts |
| Badge | 1032 × 648 (86 × 54 mm) | Pattern 3 corner, logo, name Bold, role grey |
| Letterhead | 1240 × 1754 (A4) | Logo + details, hairline, title, body, signature, Pattern 2 band |

Scale any print format proportionally: keep the ratios (logo width ≈ 38% of the poster width, tagline size ≈ 10.7% of it, side inset ≈ 12.5%).
