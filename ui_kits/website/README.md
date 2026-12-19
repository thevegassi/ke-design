# Website kit

A responsive landing page built from the design system: slide layouts translated to the web grid in `tokens/spacing.css` and the web type scale in `tokens/typography.css`.

Open `index.html` over HTTP (`python3 -m http.server` from the repo root). `Site.jsx` holds the sections; `site.css` the layout and breakpoints.

White sections (cover, about, audiences, releases) carry navy-card or oxford-blue blocks; navy sections (gradient, 12% mark watermark, soft lime glow) carry glass. Lists, figures and packages are glass on navy and solid oxford blue on white.

| Section | Built from | Slide equivalent |
| --- | --- | --- |
| Header | `Logo` (navy mark + ink), nav, `HandlePill`, `Button` | Running header |
| Cover | Pattern 3 navy band at 20%, KEY / ENTERTAINMENT, tagline | Title slide |
| Statement band | `Photo treatment="duotone" fade`, lime headline | Photo band slide |
| About | White, title + intro, bento of `NavyCard`s | About slide |
| Services | `GlassPanel` with icons | Services slide |
| Figures | `GlassPanel` lime figures + `GlassRow` list | Stat slide |
| Audiences | White half with oxford-blue `GlassRow`s + `mono` half | Mission slide |
| Packages | Four `GlassPanel`s with lime names + custom `GlassRow` | Packages slide |
| Releases | `ReleaseCover` at 10% radius, `StreamingCard`, on white | Release frame + end card |
| Contacts | `GlassRow`s with lime glyphs, lime URL | Contact slide |
| Footer | Oxford blue + Pattern 2, lime/white logo, Kazakh tagline | Wide banner |

Each navy section opens with a label + folio and a lime uppercase title.

**Breakpoints:** 1280 (4 → 2 columns), 1024 (burger menu, figures list drops below the tiles), 768 (single column, split photo moves above its text), 480.

Copy and photos are placeholders; keep the structure and replace the content.
