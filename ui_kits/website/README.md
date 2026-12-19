# Website kit

A responsive landing page for Key Entertainment, assembled entirely from the design system. There is no website in the brand file; every section is a deck or brandbook layout translated to the web grid in `tokens/spacing.css` and the web type scale in `tokens/typography.css`.

Open `index.html` over HTTP (`python3 -m http.server` from the repo root). `Site.jsx` holds the sections; `site.css` the layout and breakpoints.

The page follows the English deck: a white cover, then one continuous navy deck ground (gradient, 12% mark watermark, soft lime glow) carrying every content section. Lists, figures and packages are glass; there are no pastel cards, bento grids or coloured chips.

| Section | Built from | Source layout |
| --- | --- | --- |
| Header | `Logo` (navy mark + ink), nav, `HandlePill`, `Button` | Deck running header |
| Cover | Pattern 3 navy band at 20%, KEY / ENTERTAINMENT, tagline | Deck title slide |
| Who we are | `Photo treatment="duotone" fade`, lime headline | Deck photo band |
| Four lines | `GlassPanel` with Huge icons | Deck services slide |
| Figures | `GlassPanel` lime figures + `GlassRow` list | Deck numbers slide |
| Mission | `GlassRow`s with captions + duotone half | Deck mission split |
| Packages | Four `GlassPanel`s with lime names + custom `GlassRow` | Deck packages slide |
| Releases | `ReleaseCover` at 10% radius, `StreamingCard`, on white | Release frame + end card |
| Contacts | `GlassRow`s with lime glyphs, lime URL | Deck contact slide |
| Footer | Oxford blue + Pattern 2, lime/white logo, Kazakh tagline | Wide banner |

Each navy section opens with a label + folio (the deck header) and a lime uppercase title.

**Breakpoints:** 1280 (4 → 2 columns), 1024 (burger menu, figures list drops below the tiles), 768 (single column, split photo moves above its text), 480.

Copy is sample content from the brand's decks; replace it and keep the structure. Photos are placeholders — use real artist, studio and concert photography with the treatments in `Photo`.
