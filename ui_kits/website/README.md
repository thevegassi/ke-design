# Website kit

A responsive landing page for Key Entertainment, assembled entirely from the design system. There is no website in the brand file; every section is a deck or brandbook layout translated to the web grid in `tokens/spacing.css` and the web type scale in `tokens/typography.css`.

Open `index.html` over HTTP (`python3 -m http.server` from the repo root). `Site.jsx` holds the sections; `site.css` the layout and breakpoints.

| Section | Built from | Source layout |
| --- | --- | --- |
| Header | `Logo` (navy mark + ink), nav, `HandlePill`, `Button` | Deck running header |
| Hero | `--web-display`, Pattern 3 in lime-deep | Lime deck cover: "KEY ENTERTAINMENT / Ваш партнер в мире музыки" over the note grid |
| Who we are | `Photo treatment="duotone" fade` | Deck photo band: lime Bold headline, white body |
| Mission | `ListChip` audience ramp + duotone half | Deck mission split |
| Four lines | `ServiceCard` in the business-line tints | Brandbook company page |
| Figures | `StatTile` bento + side card with `ListChip`s | Deck bento on tropical indigo |
| Packages | `PackageCard` blue → violet → grey → lime + custom | Client-package document |
| Releases | `ReleaseCover` at 10% radius, `StreamingCard` | Release frame + end card |
| Contacts | Navy gradient, `GlassRow`s with lime glyphs, lime URL | Deck contact slide |
| Footer | Oxford blue + Pattern 2, lime/white logo, Kazakh tagline | Wide banner |

**Breakpoints:** 1280 (4 → 2 columns), 1024 (burger menu, bento folds), 768 (single column, split photo moves above its text), 480.

Copy is sample content from the brand's decks; replace it and keep the structure. Photos are placeholders — use real artist, studio and concert photography with the treatments in `Photo`.
