# Key Entertainment — Design System

Brand and product design system for **Key Entertainment** (also styled *Key Music Company*; its studio is *Key Records*), an independent full-cycle music label based in Kazakhstan.

The label describes itself as "a full-cycle independent music label providing all-round support to musicians of every genre", and runs four business lines that all brand work has to serve:

| Line | What it is |
| --- | --- |
| **Music Label** | A&R and artist development under experienced industry curators |
| **Distribution** | 0%-commission release delivery to Spotify, Apple Music, YouTube Music, TikTok, Yandex Music and other DSPs |
| **Booking Agency** | Event production, venue sourcing and promotion |
| **Records** | Studio recording, mixing and mastering |

Taglines — one per language, never translated into each other:

| Language | Tagline | Where |
| --- | --- | --- |
| Kazakh | *құлақтан кіріп, бойды алар әсем ән мен тәтті **key*** | Posters, banners, stickers, channel art — always as the `TaglineLockup` |
| Russian | *Ваш партнер в мире музыки* | Russian deck and document covers, website hero |
| English | *your partner in the world of music* | English deck |

This repository covers the brand's Figma file: the brandbook (the source of every rule here), logo artwork and colour sheets, the four patterns, the English and 2025 Russian decks (reconciled into one deck system), the client-package document, Instagram and YouTube artwork, the vertical poster, banners, stickers, release covers, video frames and the brand carriers (stationery, merch, signage) — plus a website kit assembled from those layouts. The older general deck and the Key Records decks are not used as references; only their Tabler icons were adopted into the icon set.

## Index

| Path | What |
| --- | --- |
| `styles.css` | Global entry point — `@import`s only |
| `tokens/colors.css` | Core, extended and business-line colours, gradients, semantic aliases |
| `tokens/typography.css` | Families, weights, every slide scale, the web scale, tracking |
| `tokens/spacing.css` | Slide grids, artwork sizes, web grid |
| `tokens/effects.css` | Radii, borders, shadows, photo treatments, motion |
| `tokens/fonts.css` | Webfont loading (Google Fonts) |
| `assets/logo/` | Horizontal, stacked and compact-mark lockups in every approved colour pair, plus an outline mark |
| `assets/patterns/` | Patterns 1–4 (Pattern 2 as a repeatable tile) + the deck watermark tile |
| `assets/images/` | A neutral placeholder photo for previews — not licensed brand photography |
| `components/` | React primitives — see below |
| `guidelines/` | Foundation specimen cards |
| `slides/` | Deck and document slide templates — see `slides/README.md` |
| `ui_kits/website/` | Responsive website built from the system — see its README |
| `ui_kits/formats/` | Posters, banners, stickers, avatar, release covers, video frames, business card, badge, letterhead |
| `ui_kits/social/` | Instagram posts and stories, YouTube thumbnails, channel banner |
| `ui_kits/brandbook/` | Click-through recreation of the brandbook |
| `templates/pitch-deck/` | Copyable four-slide pitch-deck starting point |
| `scripts/build.mjs` | Rebuilds `_ds_bundle.js`, `_ds_manifest.json` and `_adherence.oxlintrc.json` |
| `SKILL.md` | Agent-skill entry point |

**Previewing.** Cards, kits and slides load React from unpkg and the components from `_ds_bundle.js`. Serve the repo over HTTP (`python3 -m http.server`) rather than opening files directly. After editing anything in `components/`, `slides/`, `ui_kits/`, `tokens/` or a card, run `npm install && npm run build` to regenerate the bundle, manifest and lint config.

## Using this as a Claude skill

This repository doubles as a Claude Code / claude.ai **skill**. Two ways to install it:

1. **Account-wide** — package it and upload it under claude.ai Settings → Skills → Add (accepts a `.md`, `.zip` or `.skill` file). Once installed, it's available in every session on the account, regardless of which project is open.
2. **Per project or per machine, straight from a clone of this repo** — copy (or `git clone`) this repository's contents into:
   - `.claude/skills/key-entertainment-design/` inside a specific project, to make it available only in that project, or
   - `~/.claude/skills/key-entertainment-design/` on a given machine, to make it available in every project there.

   Keep the folder name `key-entertainment-design` to match `SKILL.md`'s `name` field. No build step is needed to use it.

The claude.ai Skills UI has no install-from-URL option; option 2 is the equivalent for anyone working from this repo.

## Components

**`components/brand/`**
- **`Logo`** — horizontal, stacked and compact-mark lockups, exact path data. `color` paints the wordmark, `markColor` the mark.
- **`TaglineLockup`** — the Kazakh tagline in IBM Plex Sans with "key" in lime SemiBold Italic; four-line or two-line.
- **`Photo`** — a photo ground with the brand treatments: 50% / 37% scrim, navy duotone, 8px blur + scrim, top fade.
- **`PatternField`** — the mark-based pattern ground: `wash` (one oversized mark, 20%) and `tile` (mark grid, 30%).

**`components/brandbook/`**
- **`SectionHeading`** — 14×60 accent bar + Nunito Sans Bold title.
- **`ColorSwatch`** — the 54px-radius colour specimen panel with hex, name, CMYK and RGB.
- **`LogoTile`** — one logo-on-ground specimen (40px radius filled, 30px outlined); `markInk` for two-tone pairs.
- **`ServiceCard`** — icon + label + copy card for the four business lines.

**`components/content/`** — shared by decks, documents and the website
- **`Button`** — lime, outline and oxford-blue pill buttons with the house hover/press states.
- **`HandlePill`** — outlined handle pill for running headers.
- **`ListChip`** — rounded list row with optional subtitle; the list style on light grounds.
- **`StatTile`** — bento figure tile.
- **`PackageCard`** — service-package tier card (blue / violet / grey / lime / custom).

**`components/release/`**
- **`ReleaseCover`** — square cover signed with the compact mark (top or corner).
- **`StreamingCard`** — "Слушайте · На всех площадках" listen-everywhere card.

**`components/deck/`**
- **`DeckHeader`** — slide running header: logo in the pair for the ground, optional section label + folio, handle pill.
- **`GlassRow`** — translucent `rgba(255,255,255,.05)` list row on dark slides, 16px radius.

**`components/social/`**
- **`Tag`** — the lime content pill (`accent`) and an outlined pill (`outline`).
- **`PostFrame`** — 1080 square post / 1080×1920 story. Models one of six Instagram layouts — see "Instagram & YouTube".
- **`MediaFrame`** — 1280×720 thumbnail. Models one of three YouTube constructions.
- **`IconBadgePost`** — one glyph at 640px inside a 960px ringed circle.

**`components/channel/`**
- **`BannerImage`** — 2560×1440 channel art with the platform's safe-area guides.

**`components/icons/`**
- **`Icon`** — renders the 80-glyph set (Tabler outline, Huge-icons solid, platform glyphs).

---

# Content fundamentals

**Three languages, distinct registers.** Russian carries the brandbook, the 2025 deck, client proposals and the website — formal, service-first. English is the outward, partner-directed deck. Kazakh is the brand's signature line and a full language of its own on social announcements (Kazakh first, then Russian, one slide per language). Social copy is the loosest register.

**Person.** Always first-person plural — *we*, *мы*, *біз*. The label speaks as an organisation, never as an individual. The audience is addressed in the third person when described ("наши артисты", "для артиста") and directly only in taglines and calls to action ("Ваш партнер…", "Слушайте"). Never "I".

**Tone.** Plain, service-first, declarative. Claims are concrete deliverables, not adjectives:

> "Our services include: Uploading releases to Spotify, Apple Music, YouTube Music, TikTok, Yandex Music and other platforms"
> "Verification and arrangement of metadata (ISRC, UPC, copyrights)"
> "Наш сервис дистрибуции предлагает загрузку песен под 0%. Это позволяет артистам получить максимальное вознаграждение от своих произведений…"

Mission and values copy is the one place where warmth is allowed, and even there it stays measured (brandbook p.02):

> **Миссия.** "Мы в Key Entertainment стремимся к тому, чтобы создавать уникальные возможности для наших артистов, предоставляя инновационные решения в области производства, дистрибуции и букинга."
> **Ценности.** "В Key Entertainment мы ценим креативность и инновации, стремимся к честности и прозрачности во всех аспектах нашего бизнеса. У нас большое уважение к артистам и мы верим в их уникальные таланты и возможности. Наша цель — создать поддерживающую среду, в которой каждый артист сможет развивать свои навыки и достигать новых вершин."

Later decks compress the same position into one line: "Мы создаём не просто артистов — мы создаём бренды." 

**Casing.** Sentence case for prose and brandbook/document headings ("Основные цвета", "Описание компании"). UPPERCASE for deck slide titles ("НАША МИССИЯ"), deck section labels and cover words. Social tags are **always lowercase**, one word where possible: `snippet`, `backstage`. Package names are Title Case inside typographic quotes: пакет “Полный цикл”.

**Punctuation.** Headings and labels take no terminal period. Colons introduce lists ("…открывает новые возможности для:"). Use the em dash with spaces in Russian ("Музыка — это…"). Typographic quotes “…” around package names.

**Numbers.** Folios and slide numbers are zero-padded two digits (`01`, `04`). Thousands are separated with a space, never a comma: `30 000 000+`, `от 200 000`. Prices start with "от" and carry the currency only in the column header ("Стоимость, KZT"). Colour builds are bare space-separated groups (`17 0 80 0`).

**Emoji.** Only in the Instagram profile bio (the brandbook mock-up has one: 🎵 Музыкальный лейбл). Never in artwork, decks, documents or on the website.

**Vibe.** Confident, technical, slightly cold — a label that wants to be read as competent infrastructure rather than as a scene. The lime accent, not the copy, carries the energy.

---

# Visual foundations

## Colour

Three core colours (brandbook p.04):

| Hex | Name | CMYK | RGB |
| --- | --- | --- | --- |
| `#D3FF33` | lime | 17 0 80 0 | 211 255 51 |
| `#9F96FF` | tropical indigo | 38 41 0 0 | 159 150 255 |
| `#0C2350` | oxford blue | 100 33 0 80 | 12 35 80 |

(The brandbook swatch prints oxford blue's RGB as `0 34 51`; `12 35 80` is the correct conversion of the hex.)

**Extended set:** `#000000` / `#0D0D0D` inverted grounds · `#07132C` midnight (dark chapter pages) · `#010814` deck gradient end · `#143A85` navy-deep (headlines, chip ramp) · `#D0CCFF` periwinkle (chapter grounds, bento tiles) · `#E8E5FF` lavender (chips, table headers) · `#080066` type on periwinkle · `#F2F2F2` / `#FFFFFF` light grounds · `#1A1A1A` body copy · `#030A16` logo wordmark ink · `#506600` type in a lime pill · `#A0CC00` / `#CEFF1A` lime press / hover · `#FEC90C` one YouTube thumbnail ground · greys `#666666` `#4D4D4D`.

**Business-line tints** — cards, packages and service tiles:

| Tint | Ground | Heading / accent | Used for |
| --- | --- | --- | --- |
| Blue | `#E9EFFC` (inner chips and second card `#D3DFF8`) | `#143A85` | Music Label · entry package · comparison cards |
| Violet | `#E8E5FF` | `#0D0099` | Distribution · second package |
| Lime | `#F9FFE5` (packages `#F4FFCC`) | `#789900` (packages `#506600`) | Booking Agency · full-service package |
| Grey | `#F2F2F2` | `#666666` (packages `#4D4D4D`) | Records · career-management package |
| Royal | `#4E80E4` | `#D3FF33` heading, white copy | The full-width "custom" package |

**Blue ramp** for stacked audience chips, light to dark: `#1B4DB1` → `#143A85` → `#0C2350`, lavender text.

**Gradients — only these:**
- English deck: `linear-gradient(165.679deg, #0C2350 15.61%, #010814 152.16%)`.
- Sticker: `linear-gradient(180deg, #D3FF33 0%, #7366FF 33%, #143A85 66%, #0C2350 100%)`.
- Pattern 1 element: `#D3FF33` → `#0C2350` across its diagonal.
- Duotone fade: `#0C2350` → transparent over 357px from the top of a duotone photo.

Rules:
- **Lime is an accent, never a body-copy ground.** It fills pills, buttons, number badges, logo tiles, covers and headlines on dark or photo grounds. Type on lime is `#0D0D0D`, `#0C2350` or `#506600` — never white.
- **Max two ground colours per artefact.** White + one brand ground (lime, indigo, oxford blue, midnight) or a photo.
- Photographs behind type or a logo are always treated — see "Photography".

## Logo

Three lockups, all in `assets/logo/` and in the `Logo` component:

| Lockup | Proportion | Use |
| --- | --- | --- |
| Horizontal | 454.951 × 120 | Default: headers, posters, frames |
| Stacked — mark centred over KEY / ENTERTAINMENT | 310.525 × 216.897 | Square and vertical spaces where the horizontal is too wide |
| Compact mark | 1064.749 × 1080 | Avatars, release covers, wide banners beside the tagline, favicons |

**Proportions** (brandbook p.02). The wordmark is two lines — KEY in Bold, ENTERTAINMENT in Light — left-aligned to a common edge and centred vertically on the mark: its cap-height spans the middle ~60% of the mark's height, and the gap between mark and wordmark is ~22% of the mark's height. Never rebuild the lockup; use the artwork in `assets/logo/`.

**Clear space** (p.03): "Охранное поле логотипа равно 1/3 его высоты. На этой области запрещается размещать любые иные графические элементы и текст." — 1/3 of the logo height on all four sides; no other graphics or text inside it.

**Alternative versions** (p.07):
- **Monochrome** — "Используется при черно-белой печати, либо при наложении поверх изображения": black on white or white on black, for one-colour printing and whenever the logo sits on a photo or other image.
- **Compact** (the mark alone) — "Обладает таким же охранным полем (1/3 от высоты) и правилами цветового сочетания": same clear space and the same pairs — navy mark on lime, lime mark on navy, navy mark on tropical indigo, white mark on a photo, black on white, white on black.

**Colour pairs.** Six approved logo-on-ground pairs. The mark and the wordmark are often different colours:

| Ground | Mark | Wordmark | Asset |
|---|---|---|---|
| `#F2F2F2` off-white (or white) | `#0C2350` | `#030A16` | `logo-*-navy-ink.svg` |
| `#D3FF33` lime | `#0C2350` | `#030A16` | `logo-*-navy-ink.svg` |
| `#9F96FF` tropical indigo | `#0C2350` | `#030A16` | `logo-*-navy-ink.svg` |
| `#0C2350` oxford blue | `#D3FF33` | `#FFFFFF` | `logo-*-lime-white.svg` |
| `#0D0D0D` near-black | `#9F96FF` | `#FFFFFF` | `logo-*-indigo-white.svg` |
| photo, blurred 8px + 50% black | `#FFFFFF` | `#FFFFFF` | `logo-*-white.svg` |

Single-colour fallbacks for one-ink reproduction: all `#0D0D0D` on `#F2F2F2`, all white on `#0D0D0D`. Never white on lime, never white on tropical indigo, never a dark logo on oxford blue.

**On release covers** the label signs with the compact mark only — see "Release covers".

**Misuse** (p.08), verbatim:
- "Не допускается искажение пропорций логотипа" — never distort the proportions.
- "Не допускается изменение шрифта в логотипе" — never re-set the wordmark in another typeface.
- "Не допускается применение эффекта прозрачности" — no transparency.
- "Нельзя окрашивать в цвета не в фирменном стиле" — no colours outside the brand palette.
- "Не допускается применение эффекта тени" — no drop shadow.
- "Не допускается добавление обводок" — no outline or stroke.

The one sanctioned exception is signage: indoor signs may render the mark as an indigo neon outline (p.22) — a physical light, not a stroke added to the artwork.

## Typography

Four families, each with a fixed role. Pick the system for the artefact and do not mix systems.

| Family | Role |
| --- | --- |
| **Nunito Sans** | The brand face — the only one the brandbook declares (p.06: Bold, Semibold, Regular, Extralight). Brandbook, social, decks, stationery, the website. ExtraBold is used for deck titles and figures. |
| **Manrope** | Long-form proposal copy: client-package documents (titles Bold, everything else Regular) and the brandbook's intro paragraph. |
| **IBM Plex Sans** | The Kazakh tagline lockup only: Regular, with "key" in SemiBold Italic. |

The first English deck was set in Inter; new decks use Nunito Sans (see "Presentations").

**Scales** (all at 1920 px wide unless noted; tokens in `tokens/typography.css`):

| System | Scale |
| --- | --- |
| Brandbook | 96 cover · 72 page title · 48 section · 36 lead/folio · 32 body · 28 card label. Headings set solid (line-height 1). |
| Social (1080) | Display 110–162 at 1.04; tags 28.8 SemiBold. |
| Deck | 233 cover words Bold (0.9) · 100 figures Bold (0.7; 130 lime on navy) · 80 titles ExtraBold uppercase · 60 tagline · 48 card headings SemiBold · 40 body (1.1) · 36 list rows and handle pill · 24 section label and folio; all `-0.03em` (cover words `-0.05em`). |
| Documents (packages) | Manrope: 96 cover Bold · 72 title Bold `#143A85` · 32 package heading · 24 body and bullets. |
| Stationery | Nunito Sans: name Regular (business card) or Bold (badge), role Regular grey, contacts Regular with Tabler glyphs; letterhead body 11 pt / 1.55. |
| Tagline lockup | Size scales with the artefact; line-height 1.25: 116.7 on the 1088 poster, 114.6 on the 1000 sticker, 88.5 on the 1920 banner. |
| Web | `--web-display` 30–96 · `--web-h1` 34–64 · `--web-h2` 28–48 · `--web-h3` 21–32 · `--web-lead` 18–26 · body 17 (Manrope, 1.5) · small 14. Roughly the slide scale at 2/3, clamped for phones. |

Roboto appears only inside platform UI mock-ups, and SF Pro, Bahnschrift, Saleha, Mansalva and Aeroport only in one-off artwork; none of them is a brand typeface. Release-cover lettering is bespoke per release.

## Layout & grid

Slides and pages are 1920×1080. Two margins, never mixed on one artefact:

- **108px** — brandbook pages and client-package documents. 1704px live width. Title at 108/108; content from y≈220. Column gap 30–32 (cards 16–20); vertical stacks 24 / 32 / 48 / 60 / 72 / 96.
- **60px** — every deck slide. 1800px live width. Running header 60px tall at y=60; title at y=200; content from y≈316. Rows/chips 10px apart.

**Split screen**: half the frame (960px) is a photo bleeding to three edges; the other half holds the text in the margin grid. Used for mission and about slides.

**Fixed elements:** the running header on every deck slide; the folio on every brandbook page; the 14×60 accent bar 30px left of a section heading.

**Web grid:** fluid gutter `clamp(20px, 5.625vw, 108px)` (the 108/1920 margin as a proportion), content up to 1704px, section rhythm `clamp(56px, 6vw, 96px)`, card gaps 16 / 20 / 30, breakpoints 1280 / 1024 / 768 / 480 — see "Website".

## Formats

| Format | Size | Margin / construction |
| --- | --- | --- |
| Instagram post | 1080 × 1080 | 65px margin (60 on brandbook mock-ups) |
| Instagram story | 1080 × 1920 | 65px margin |
| Carousel | 2160 / 3240 × 1080 | 1080 slides, continuous artwork across them |
| YouTube thumbnail | 1280 × 720 | 72px margin |
| YouTube channel art | 2560 × 1440 | Safe area centred (`BannerImage`) |
| YouTube avatar | 800 × 800 | Mark cropped past the circle |
| Wide banner (community cover, header strip, stage screen) | 1920 × 768 | Lime mark + two-line tagline, centred |
| Profile avatar | 1080 × 1080 | Navy mark at 45% of the edge on white |
| Vertical poster / roll-up | 1088 × 1793 (85 × 140) | See "Posters" |
| Sticker | 1000 × 1000 | Tagline on the sticker gradient |
| Release cover | 3000 × 3000 | Mark only — see "Release covers" |
| Video frames | 1920 × 1080 | Release frame, end card |
| Slides | 1920 × 1080 | 60px (deck) or 108px (documents) |
| Business card | 50 × 90 mm, vertical | See "Brand carriers" |
| Badge | 86 × 54 mm | See "Brand carriers" |
| Letterhead | A4 | See "Brand carriers" |

All non-social formats are built at true size in `ui_kits/formats/`.

## Posters, banners & stickers

**Vertical poster (1088 × 1793).** Oxford blue + Pattern 2 tone-on-tone (`pattern-2-navy.svg`, `#112753`). Horizontal logo, lime mark + white wordmark, 109px tall, centred, top at y≈180. Kazakh tagline 116.7px, four lines, left-aligned at x≈137 (12.5% of the width), top at y≈600. Instagram glyph (lime) + domain in Nunito Sans 48.5px white, centred, at y≈1548. To scale to any poster size keep the ratios: logo width ≈ 38% of the poster width, tagline size ≈ 10.7%, side inset ≈ 12.5%.

**Wide banner (1920 × 768).** Oxford blue + Pattern 2. Lime compact mark 226px tall, 74px gap, then the tagline in two lines at 88.5px; the group centred both ways.

**Sticker (1000 × 1000).** Sticker gradient, tagline 114.6px white with "key" also white, at 90/245. A second sticker type stacks black/white bands with one condensed uppercase word per band (АБАЙЛА / МЫҚТЫ / КОНТЕНТ); keep it to three bands.

## Release covers & video frames

**Covers (3000 × 3000).** The artwork, title lettering and artist name belong to the release; the brand typefaces are not required. The label's only presence is the **compact mark, single colour (white or near-black), ~5% of the edge (148px)** — centred about 10% from the top, or in the bottom-right corner ~5% in. Never the full logo, never both positions. Artist name small and tracked out.

**Release video frame (1920 × 1080).** White; Pattern 3 in `#F2F2F2` bleeding off the left; the cover at 600px with a 60px radius (10% of its edge) at 130/240; the horizontal navy/ink logo 82.7px tall at 914/336.

**End card (1920 × 1080).** White, `StreamingCard` at native size, centred: 64px platform glyphs, "Слушайте" Nunito Sans 22px `#4D4D4D`, "На всех площадках" ExtraBold 33px `#1A1A1A`.

Whenever a cover appears inside any other brand frame (post, page, slide), round it at 10% of its edge.

## Brand carriers

The brandbook's "Носители бренда" chapter (pp.18–22) defines how the identity lands on physical objects. Templates for the stationery are in `ui_kits/formats/` (tab "Print & stationery").

**Stationery** (pp.20–21):
- **Business card, 50 × 90 mm, vertical.** Front: white with Pattern 2 in lavender over the whole card; Instagram glyph + handle centred at the top; the navy compact mark centred, about a third of the card's width; e-mail glyph + address centred at the bottom. Back: white; horizontal navy/ink logo centred at the top; name in Nunito Sans Regular, large, centred at mid-height with the role small and grey below; phone and e-mail rows with Tabler glyphs, left-aligned, in the lower quarter.
- **Badge, 86 × 54 mm, horizontal, navy lanyard.** White; Pattern 3 in lavender fading in from the top-right corner; horizontal navy/ink logo top-left; name in Nunito Sans Bold on two lines; role in Regular light grey, e.g. CEO “Key Entertainment”.
- **Letterhead, A4.** Horizontal navy/ink logo top-left; company details small, grey, right-aligned top-right; a hairline rule under the header; document title centred; body in Nunito Sans Regular, left-aligned; date bottom-left, signature and name bottom-right; Pattern 2 in lavender as a band along the bottom edge.
- **Notebooks.** Covers in the approved pairs: white with navy/ink logo, lime with navy/ink, oxford blue with lime/white, near-black with indigo/white — logo left-aligned and vertically centred.

**Apparel** (p.18): a varsity-style "KEY" chest print in tropical indigo with a light outline on a near-black hoodie; the compact mark as an oversized window filled with photography on a lavender tee; the horizontal logo (indigo mark, white wordmark) embroidered on a black cap, with "KEY" on the strap.

**Merchandise** (p.19): a natural-canvas shopper printed with the tagline sticker (gradient, Kazakh tagline) and a small horizontal logo beneath; a vinyl sleeve in lime with an oversized cropped mark and a grey tracklist inner sleeve ("TRACKLIST", Nunito Sans Bold, numbered "01 TRACK"); mugs in black and white with a tea-tag-shaped label carrying the mark in an approved pair.

**Signage** (p.22): outdoor — a white lightbox with the horizontal navy/ink logo top-left, the service line in Nunito Sans Regular (e.g. "профессиональная студия звукозаписи") and a faint oversized mark bleeding off the right; indoor — the mark as an indigo neon outline beside the wordmark as white dimensional letters on a dark wall.

## Instagram & YouTube

`PostFrame` and `MediaFrame` each model one pattern. The six Instagram layouts and three YouTube constructions in use:

**Instagram square / story:**
1. **Snippet tag** (`PostFrame`) — logo top-left, full-bleed darkened photo, lime pill tag + single-colour title bottom-left.
2. **Two-tone release announcement** — same photo/logo placement, no tag: a two-line title bottom-left, release name in lime, artist in white.
3. **Editorial/campaign post** — logo top-left, a centred headline + subtitle on white with a faint pattern band, photo cropped into the lower portion only.
4. **Story with a repeated-text band** — full-bleed darkened photo, logo top-left, a repeating marquee of one word (`snippet snippet snippet…`) as a band above the title.

**Instagram carousels:**
5. **Cross-promo intro slide** — logo top-left, headline centred-left, the lime "swipe" pill (`листайте карусель`) directly under the headline, then an illustration.
6. **Multilingual announcement** — white ground, running header (logo + URL) on every slide, small stacked pill badges top-left, one slide of body copy per language (Kazakh, then Russian), bold closing line.

**YouTube thumbnails:**
- **Photo-scrim** (`MediaFrame`) — solid ground (often `#FEC90C`), full-bleed photo at a 37% scrim, centred logo, lime caption bar along the bottom.
- **Navy card** — navy ground with a faint small mark pattern; a bleeding portrait on one side; a white rounded card on the other with a two-line headline (Regular + Bold). No scrim.
- **Light diagonal-stripe** — light navy ground with a diagonal stripe texture, bold navy headline bottom-left, an undarkened prop photo on the right.

**Channel:** the banner carries the Kazakh tagline. The 800 × 800 avatar crops the mark past all four edges of the circle — the one place the mark is cropped.

## Presentations

One deck system for every presentation, reconciled from the brand's English deck and its 2025 Russian deck, plus a document style for written proposals. Templates and the full reconciliation table are in `slides/README.md`.

- **Typeface:** Nunito Sans, tracked `-0.03em` (replaces the English deck's Inter — the brandbook declares Nunito Sans only).
- **Grid:** 1920×1080, 60px margins.
- **Header:** `DeckHeader` — 60px logo in the approved pair for the ground, optional section label + folio, outlined handle pill.
- **Titles:** ExtraBold 80px uppercase at y=200 — lime on navy, oxford blue on white, white on tropical indigo.
- **Lists:** 36px rows, 16px radius, 10px apart — `GlassRow` on navy, `ListChip` on light grounds.
- **Grounds:** white, navy gradient, tropical indigo, lime (covers), navy-duotone photo; max two per slide.
- **Cover:** white with KEY / ENTERTAINMENT at 233px Bold and the tagline, or lime with the title top-left and Pattern 3 in lime-deep over the lower two-thirds.
- **Documents** (proposals, commercial offers): the brandbook grid (108px), Manrope copy, square-cornered tint cards (`PackageCard`).

## Website

There is no website in the brand file; `ui_kits/website/` assembles one from the slide layouts above. Rules:

- **Header:** white, sticky, `--web-header-h` tall; navy/ink logo 36px left; Nunito Sans SemiBold 16px nav; handle pill + one lime `Button` right. Below 1024px the nav becomes a burger menu.
- **Hero:** lime ground, `--web-display` Bold uppercase oxford blue, Russian tagline as subtitle, one `dark` + one `outline` button, Pattern 3 (lime-deep at 55%) below.
- **Bands:** a duotone photo band with a lime headline; split sections (text + duotone half) that stack photo-first below 768px.
- **Content sections** map one-to-one to slide layouts: business lines (`ServiceCard` tints), figures (`StatTile` bento on tropical indigo), packages (`PackageCard` row + custom), releases (`ReleaseCover` + `StreamingCard`), contacts (navy gradient, `GlassRow`s, lime URL).
- **Footer:** oxford blue + Pattern 2, lime/white logo, Kazakh tagline, monochrome lime platform glyphs.
- One lime primary button per view. Section grounds alternate white / off-white / one brand colour; never two brand-colour sections back to back.
- Text never sits on an untreated photo; body copy never below 16px.

## Backgrounds & patterns

Four patterns, each a distinct motif:

1. **Pattern 1** (`pattern-1.svg`) — diagonal stripes: a square cut on the diagonal, filled with a lime → oxford-blue gradient, repeated on a 108.17px grid. Decorative bands on light pages.
2. **Pattern 2** (`pattern-2.svg` tile, `pattern-2-tile.svg` single cut-out) — small mark-shaped cut-outs, 28.76px, rows 28.76px apart with every other row offset half a step: repeat tile 115.056 × 57.528. Tone-on-tone on dark grounds (`pattern-2-navy.svg`, `#112753` on `#0C2350` — barely visible), lavender on white (`pattern-2-lavender.svg`) as a strip along a slide's bottom edge.
3. **Pattern 3** (`pattern-3*.svg`) — a grid of music notes. Lime-deep on lime covers, off-white on white video frames, indigo on brandbook pages.
4. **Pattern 4** (`pattern-4*.svg`) — tiled chevrons, tropical indigo and white.

The English deck tiles the mark (`pattern-deck-tile*.svg`) at 30% in `mix-blend-mode: overlay`, with one 754px lime circle blurred into a soft glow (≈260px blur, 55%) in the bottom-right corner — a light source, never a shape behind text. Brandbook chapter pages bleed one oversized mark off the left edge at 20% (`PatternField`).

No illustrations, and icons are never used as decoration.

## Photography

Live-music, studio and artist photography: cool, blue-shifted, high-contrast, often motion-blurred. Never warm filters or grain. Every photo carrying type or a logo takes one treatment (`Photo` component):

| Treatment | Recipe | Where |
| --- | --- | --- |
| Scrim | 50% black over the photo | Posts, stories, logo on photo |
| Soft scrim | 37% black | YouTube thumbnails |
| Blur + scrim | 8px blur, then 50% black | Logo specimen on photo |
| Navy duotone | `#0C2350` layer in `mix-blend-mode: color`; optional 7px blur; navy fade from the top behind a headline | 2025 deck, website bands and splits |
| Navy overlay | Dark photo under a translucent navy layer | Section dividers |

Lime outline strokes may be drawn over a duotone photo; nothing else is drawn on photos.

## Radii, borders, cards, shadows

Radii are specific — copy them, don't normalise:
`0` package cards, bento tiles · `5px` social crop frame · `10px` deck content block · `12px` brandbook service card · `16px` list chips, deck rows, streaming card · `30px` bento/side cards, outlined logo specimen · `40px` logo colour tile · `54px` colour swatch · `999px` pills and buttons · `50%` number badge, lime blob · 10% of the edge for covers inside frames.

**No shadows** anywhere except the device-mockup stack (`--shadow-device`), used solely to float a phone render. Borders appear only as the 2px pill outline, the 1px outlined logo specimen and the clear-space diagram rules. Cards are separated by air and tint, never by lines.

Transparency at stated values only: `.05` glass rows, `.2` pattern wash, `.3` deck watermark and meta text, `.37` / `.5` scrims, `.5` chip subtitles, `.8` contact labels. Blur only on photos (7–8px) — never frosted glass behind UI.

## Interaction & motion

The file is static; these house defaults keep interactive work in character (flat, fast, no bounce):

- **Hover:** shift the ground one step — lime → `#CEFF1A`, oxford blue → `#143A85`, outline → 6% oxford-blue wash. Never scale, never shadow.
- **Press:** darken — lime → `#A0CC00`, oxford blue → `#07132C`.
- **Transitions:** `180ms cubic-bezier(.2,0,.2,1)` on colour and opacity only. Fades, never slides. No parallax.
- **Focus:** 2px outline at 2px offset — lime on dark grounds, oxford blue on light.

---

# Iconography

Two icon families, both extracted from the file into `components/icons/icon-data.js`; render with `<Icon name="…" />`. Never mix families in one artefact.

- **Tabler Icons — outline, 30 glyphs.** 2px stroke on a 24px grid (1.333px at 16, scales with size), round caps, single colour. For service cards, social posts (one glyph at 640px in a ring), stationery, platform rows and the website. Names: `TablerIconMicrophone`, `TablerIconHeadphones`, `TablerIconPlaylistAdd`, `TablerIconRadio`, `TablerIconMusicBolt`, `TablerIconWaveSawTool`, `TablerIconEdit`, `TablerIconSchool`, `TablerIconStar`, `TablerIconUserCheck`, `TablerIconMusic`, `TablerIconVinyl`, `TablerIconPlaylist`, `TablerIconPlayerTrackNext`, `TablerIconFlame`, `TablerIconNews`, `TablerIconUser`, `TablerIconUsers`, `TablerIconMail`, `TablerIconMailOpened`, `TablerIconMailForward`, `TablerIconAddressBook`, `TablerIconPhoneCall`, `TablerIconQuestionMark`, `TablerIconBrandSpotify`, `TablerIconBrandYoutube`, `TablerIconBrandInstagram`, `TablerIconBrandTiktok`, `TablerIconBrandTelegram`, `TablerIconBrandVk`.
- **Huge-icons — solid, 17 glyphs.** For deck slides: service cards and card headings (e.g. `HugeIconUserSolidUser`). Names all begin `HugeIcon…`.

No icon font, no sprite sheet, no emoji, no Unicode symbols as icons. Platform logos in their own colours belong to the platforms; inside the brand use the monochrome Tabler brand glyphs.

When a glyph is missing, take it from **Tabler Icons** outline (the official `@tabler/icons` set, stroke 2 at 24) for everything except deck cards, which use Huge-icons solid.

---

# Caveats

- **Font binaries.** The Figma file carries no font files; all four families load from Google Fonts. If the label licenses specific cuts, drop them into `assets/fonts/` and replace `tokens/fonts.css`.
- **One deck from two.** The English and 2025 Russian decks disagree on typeface, title size and list style; the reconciliation in `slides/README.md` follows the brandbook wherever they conflict. The 2025 deck also puts a white logo on tropical indigo, which is not an approved pair; the templates use the navy mark + ink wordmark.
- **Not references.** The older general deck and the Key Records decks and price list are not used as references (only their Tabler icons were adopted).
- **Contacts.** Templates carry placeholders (`@account`, `name@company.com`, `www.site.kz`) — fill in the current ones per artefact.
- **Photography.** No licensed brand photography ships with this repo — `assets/images/photo-placeholder.svg` stands in. Use the label's own artist, studio and concert photos.
- **Website.** No website exists in the source; `ui_kits/website/` is composed from the source's slide layouts and should be read as the brand applied to the web, not as an existing site.
