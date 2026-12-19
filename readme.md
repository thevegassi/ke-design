# Key Entertainment — Design System

Design system of **Key Entertainment**, a music label: brand rules, tokens, React components, logo and pattern artwork, and templates for presentations, social media, posters, release covers, video frames, stationery and a website.

Taglines — one per language, never translated into each other:

| Language | Tagline | Where |
| --- | --- | --- |
| Kazakh | *құлақтан кіріп, бойды алар әсем ән мен тәтті **key*** | Posters, banners, stickers, channel art — always as the `TaglineLockup` |
| Russian | *Ваш партнер в мире музыки* | Russian presentations, website hero |
| English | *your partner in the world of music* | English presentations |

The brandbook rules (logo, clear space, colour, typography, misuse) are quoted verbatim where they exist; everything else below is the system's own specification.

## Index

| Path | What |
| --- | --- |
| `styles.css` | Global entry point — `@import`s only |
| `tokens/colors.css` | Core, extended and tint colours, gradients, semantic aliases |
| `tokens/typography.css` | Families, weights, slide and web scales, tracking |
| `tokens/spacing.css` | Slide grids, artwork sizes, web grid |
| `tokens/effects.css` | Radii, borders, shadows, photo treatments, motion |
| `tokens/fonts.css` | Webfont loading (Google Fonts) |
| `assets/logo/` | Horizontal, stacked and compact-mark lockups in every approved colour pair, plus an outline mark |
| `assets/patterns/` | Patterns 1–4 (Pattern 2 as a repeatable tile) + the deck watermark tile |
| `assets/images/` | Placeholder photo and cut-out for previews |
| `components/` | React primitives — see below |
| `guidelines/` | Foundation specimen cards |
| `slides/` | Slide templates — see `slides/README.md` |
| `ui_kits/website/` | Responsive landing page — see its README |
| `ui_kits/formats/` | Posters, banners, stickers, avatar, release covers, video frames, business card, badge, letterhead |
| `ui_kits/social/` | Instagram posts and stories, YouTube thumbnails, channel banner |
| `ui_kits/brandbook/` | Click-through brandbook |
| `templates/pitch-deck/` | Copyable four-slide pitch-deck starting point |
| `scripts/build.mjs` | Rebuilds `_ds_bundle.js`, `_ds_manifest.json` and `_adherence.oxlintrc.json` |
| `SKILL.md` | Agent-skill entry point |
| `LICENSE`, `THIRD_PARTY_NOTICES.md` | Licence terms and third-party notices |

**Previewing.** Cards, kits and slides load React from unpkg and the components from `_ds_bundle.js`. Serve the repo over HTTP (`python3 -m http.server`) rather than opening files directly. After editing anything in `components/`, `slides/`, `ui_kits/`, `tokens/` or a card, run `npm install && npm run build` to regenerate the bundle, manifest and lint config.

## Installing in AI agents

This repository is an agent **skill** (`SKILL.md` at the root), for Key Entertainment and the people it authorises (see "License").

**Any coding agent, one command** — the `skills` CLI asks which agents to install into (Claude Code, Cursor, Codex, GitHub Copilot, Gemini CLI, Windsurf and others):

```
npx skills@latest add thevegassi/ke-design
```

Without prompts:

```
npx skills@latest add thevegassi/ke-design -g -y                          # globally, every project on this machine
npx skills@latest add thevegassi/ke-design -a claude-code -y              # one agent, current project
npx skills@latest add thevegassi/ke-design -a cursor codex gemini-cli -y  # several agents at once
```

| Agent | `-a` value |
| --- | --- |
| Claude Code | `claude-code` |
| Cursor | `cursor` |
| OpenAI Codex | `codex` |
| GitHub Copilot | `github-copilot` |
| Gemini CLI | `gemini-cli` |
| Windsurf | `windsurf` |
| Cline / Roo Code | `cline` / `roo` |
| OpenCode | `opencode` |
| JetBrains Junie | `junie` |
| Zed | `zed` |

`npx skills@latest add --help` lists the rest; update later with `npx skills@latest update`.

**claude.ai** — upload the packaged skill under Settings → Skills → Add (accepts a `.zip` or `.skill` of this repository).

**Manual** — copy the repository into the agent's skills folder, keeping the folder name `key-entertainment-design` to match `SKILL.md`: `.claude/skills/` (Claude Code, per project) or `~/.claude/skills/` (all projects), `.agents/skills/` for agents that read the shared folder (Cursor, Codex, Gemini CLI and others).

**Chat assistants without a skills system** — start the chat with: *"Use the Key Entertainment design system: read https://raw.githubusercontent.com/thevegassi/ke-design/main/readme.md and follow its rules in every design."* (requires web access).

No build step is needed to use the skill.

## Components

**`components/brand/`**
- **`Logo`** — horizontal, stacked and compact-mark lockups, exact path data. `color` paints the wordmark, `markColor` the mark.
- **`TaglineLockup`** — the Kazakh tagline in IBM Plex Sans with "key" in lime SemiBold Italic; four-line or two-line.
- **`Photo`** — a photo ground with the brand treatments: cobalt `mono`, navy `duotone`, `lime`, `bw`, scrims, blur + scrim; navy or black fade.
- **`PatternField`** — the mark-based pattern ground: `wash` (one oversized mark, 20%) and `tile` (mark grid).

**`components/brandbook/`**
- **`SectionHeading`** — 14×60 accent bar + Nunito Sans Bold title.
- **`ColorSwatch`** — the 54px-radius colour specimen panel with hex, name, CMYK and RGB.
- **`LogoTile`** — one logo-on-ground specimen (40px radius filled, 30px outlined); `markInk` for two-tone pairs.
- **`ServiceCard`** — icon + label + copy card on a light tint.

**`components/content/`**
- **`Button`** — lime, outline and oxford-blue pill buttons with hover and press states.
- **`HandlePill`** — outlined handle pill for running headers.

**`components/release/`**
- **`ReleaseCover`** — square cover signed with the compact mark (top or corner).
- **`StreamingCard`** — "Слушайте · На всех площадках" listen-everywhere card.

**`components/deck/`**
- **`DeckHeader`** — slide running header: logo in the pair for the ground, optional section label + folio, handle pill.
- **`GlassRow`** — list row, 16px radius: glass `rgba(255,255,255,.05)` on navy, solid oxford blue on white, `#DEFF66` on pale lime, or outlined; optional caption line. The only list style.
- **`GlassPanel`** — glass tile on navy: lime icon, lime figure, title, copy or dotted items. For figures, services and packages.
- **`NavyCard`** — navy gradient card with watermark, lime uppercase title and large lime icon, for bento layouts on white grounds.

**`components/social/`**
- **`Tag`** — the lime content pill (`accent`) and an outlined pill (`outline`).
- **`PostFrame`** / **`MediaFrame`** — simple post / thumbnail frames (photo, logo, tag, title); full designs are in `ui_kits/social/Posts.jsx`.
- **`OutlineText`**, **`Ticker`**, **`Swash`**, **`Sticker`**, **`HighlightTitle`**, **`VinylMockup`** — outlined type, repeated-word ticker, hand-drawn underline, sticker stack, thumbnail title bar, release mock-up — see "Signature devices".
- **`IconBadgePost`** — one glyph at 640px inside a 960px ringed circle.

**`components/channel/`**
- **`BannerImage`** — 2560×1440 channel art with the platform's safe-area guides.

**`components/icons/`**
- **`Icon`** — renders the 47-glyph set (Tabler outline, Huge-icons solid).

---

# Copy on artwork

**Languages.** Russian for presentations, documents and the website; English for international presentations; Kazakh for the tagline and for social announcements (Kazakh first, then Russian, one slide per language).

**Person.** First-person plural — *мы*, *we*, *біз*. The audience is addressed directly only in taglines and calls to action ("Ваш партнер…", "Слушайте").

**Tone.** Plain and concrete: deliverables, not adjectives. Short headlines, no exclamation marks in titles.

**Casing.** Sentence case for prose and document headings. UPPERCASE for slide titles, section labels and cover words. Social tags are lowercase, one word where possible: `snippet`, `backstage`. Package names are Title Case in typographic quotes: пакет “Полный цикл”.

**Punctuation.** No terminal period in headings and labels. A colon introduces a list. Spaced em dash in Russian ("Музыка — это…").

**Numbers.** Folios are zero-padded (`01`, `04`). Thousands are separated with a space: `30 000 000+`.

**Emoji.** Only in a social profile bio. Never in artwork, presentations, documents or on the website.

---

# Visual foundations

## Colour

Three core colours (brandbook):

| Hex | Name | CMYK | RGB |
| --- | --- | --- | --- |
| `#D3FF33` | lime | 17 0 80 0 | 211 255 51 |
| `#9F96FF` | tropical indigo | 38 41 0 0 | 159 150 255 |
| `#0C2350` | oxford blue | 100 33 0 80 | 12 35 80 |

**Extended set:** `#0D0D0D` near-black · `#07132C` midnight · `#010814` deck gradient end · `#143A85` navy-deep (headlines, social grounds) · `#F2F2F2` / `#FFFFFF` light grounds · `#1A1A1A` body copy · `#030A16` logo wordmark ink · `#506600` type in a lime pill · `#A0CC00` / `#CEFF1A` lime press / hover · `#F4FFCC` pale lime panel · `#DEFF66` rows on pale lime · `#E9EFFC` / `#D3DFF8` light blue cards · greys `#666666` `#4D4D4D` · `#D0CCFF` periwinkle and `#E8E5FF` lavender (brandbook pages only).

**Gradients — only these:**
- Deck ground: `linear-gradient(165.679deg, #0C2350 15.61%, #010814 152.16%)`.
- Sticker: `linear-gradient(180deg, #D3FF33 0%, #7366FF 33%, #143A85 66%, #0C2350 100%)`.
- Pattern 1 element: `#D3FF33` → `#0C2350` across its diagonal.
- Duotone fade: `#0C2350` → transparent over 357px from the top of a duotone photo.

Rules:
- **The working palette is white, oxford blue / navy, lime and the neutrals.**
- **Lime is an accent, never a body-copy ground.** It fills pills, buttons, logo tiles, covers, split panels and headlines on dark or photo grounds. Type on lime is `#0D0D0D`, `#0C2350` or `#506600` — never white.
- **Violet to a minimum.** Tropical indigo is a logo ground and a brandbook colour; periwinkle and lavender appear only on brandbook pages. Presentations, website, social and stationery do not use violet grounds, cards, chips, tables or patterns.
- **Max two ground colours per artefact.** White + one brand ground (lime, oxford blue, midnight) or a photo.
- **No pastel cards, tinted tables or coloured chip ramps.** Blocks are glass on navy, oxford blue on white (see "Presentations").
- Photographs behind type or a logo are always treated — see "Photography".

## Logo

Three lockups, all in `assets/logo/` and in the `Logo` component:

| Lockup | Proportion | Use |
| --- | --- | --- |
| Horizontal | 454.951 × 120 | Default: headers, posters, frames |
| Stacked — mark centred over KEY / ENTERTAINMENT | 310.525 × 216.897 | Square and vertical spaces where the horizontal is too wide |
| Compact mark | 1064.749 × 1080 | Avatars, release covers, wide banners beside the tagline, favicons |

**Proportions.** The wordmark is two lines — KEY in Bold, ENTERTAINMENT in Light — left-aligned to a common edge and centred vertically on the mark: its cap-height spans the middle ~60% of the mark's height, and the gap between mark and wordmark is ~22% of the mark's height. Never rebuild the lockup; use the artwork in `assets/logo/`.

**Clear space:** "Охранное поле логотипа равно 1/3 его высоты. На этой области запрещается размещать любые иные графические элементы и текст." — 1/3 of the logo height on all four sides; no other graphics or text inside it.

**Alternative versions:**
- **Monochrome** — "Используется при черно-белой печати, либо при наложении поверх изображения": black on white or white on black, for one-colour printing and whenever the logo sits on a photo or other image.
- **Compact** (the mark alone) — "Обладает таким же охранным полем (1/3 от высоты) и правилами цветового сочетания": same clear space and the same pairs.

**Colour pairs.** Six approved logo-on-ground pairs. The mark and the wordmark are often different colours:

| Ground | Mark | Wordmark | Asset |
|---|---|---|---|
| `#F2F2F2` off-white (or white) | `#0C2350` | `#030A16` | `logo-*-navy-ink.svg` |
| `#D3FF33` lime | `#0C2350` | `#030A16` | `logo-*-navy-ink.svg` |
| `#9F96FF` tropical indigo | `#0C2350` | `#030A16` | `logo-*-navy-ink.svg` |
| `#0C2350` oxford blue | `#D3FF33` | `#FFFFFF` | `logo-*-lime-white.svg` |
| `#0D0D0D` near-black | `#9F96FF` | `#FFFFFF` | `logo-*-indigo-white.svg` |
| photo, blurred 8px + 50% black | `#FFFFFF` | `#FFFFFF` | `logo-*-white.svg` |

Single-colour fallbacks for one-ink reproduction: all `#0D0D0D` on `#F2F2F2`, all white on `#0D0D0D`. Never white on lime, never white on tropical indigo, never a dark logo on oxford blue. On social photography and dark social grounds the logo is lime mark + white wordmark, or all white.

**On release covers** the label signs with the compact mark only — see "Release covers".

**Misuse**, verbatim:
- "Не допускается искажение пропорций логотипа" — never distort the proportions.
- "Не допускается изменение шрифта в логотипе" — never set the wordmark in another typeface.
- "Не допускается применение эффекта прозрачности" — no transparency.
- "Нельзя окрашивать в цвета не в фирменном стиле" — no colours outside the brand palette.
- "Не допускается применение эффекта тени" — no drop shadow.
- "Не допускается добавление обводок" — no outline or stroke.

The one exception is signage: indoor signs may render the mark as a neon outline — a physical light, not a stroke added to the artwork.

## Typography

| Family | Role |
| --- | --- |
| **Nunito Sans** | The brand face: Bold, SemiBold, Regular, ExtraLight (plus ExtraBold for slide titles and figures). Presentations, social, posters, stationery, the website. |
| **Manrope** | Long-form reading copy: web body text, long document paragraphs. |
| **IBM Plex Sans** | The Kazakh tagline lockup only: Regular, with "key" in SemiBold Italic. |

Release-cover lettering is bespoke per release; no other typefaces.

**Scales** (at 1920 px wide unless noted; tokens in `tokens/typography.css`):

| System | Scale |
| --- | --- |
| Brandbook pages | 96 cover · 72 page title · 48 section · 36 lead/folio · 32 body · 28 card label. Headings set solid (line-height 1). |
| Social (1080) | Display 104–162 at 1.04; kicker 44–76 Light/Regular; tags 28.8 SemiBold. |
| Slides | 233 cover words Bold (0.9) · 130 figures Bold lime · 80 titles ExtraBold uppercase · 60 tagline · 48 card headings · 40 body (1.1) · 32 list rows · 24 section label and folio; all `-0.03em` (cover words `-0.05em`). |
| Posters (1088 wide) | Display 120–176; kicker 76 Light; info line 48. |
| Stationery | Name Regular (business card) or Bold (badge), role Regular grey, contacts Regular with Tabler glyphs; letterhead body 11 pt / 1.55. |
| Tagline lockup | Line-height 1.25; 116.7 on the 1088 poster, 114.6 on the 1000 sticker, 88.5 on the 1920 banner. |
| Web | `--web-display` 30–96 · `--web-h1` 34–64 · `--web-h2` 28–48 · `--web-h3` 21–32 · `--web-lead` 18–26 · body 17 (Manrope, 1.5) · small 14. |

All type is set with cap-height trimming (`text-box: trim-both cap alphabetic`), so spacing is measured from cap height to baseline.

## Layout & grid

Slides and pages are 1920×1080. Two margins, never mixed on one artefact:

- **60px** — every slide. 1800px live width. Running header 60px tall at y=60; title at y=200; content from y≈316. Rows 10px apart.
- **108px** — brandbook pages and long documents. 1704px live width. Title at 108/108; content from y≈220. Column gap 30–32 (cards 16–20); vertical stacks 24 / 32 / 48 / 60 / 72 / 96.

**Split screen:** half the frame (960px) is a photo bleeding to three edges; the other half holds the text in the margin grid.

**Fixed elements:** the running header on every slide; the folio on every brandbook page; the 14×60 accent bar 30px left of a brandbook section heading.

**Web grid:** fluid gutter `clamp(20px, 5.625vw, 108px)`, content up to 1704px, section rhythm `clamp(56px, 6vw, 96px)`, card gaps 10 / 16 / 30, breakpoints 1280 / 1024 / 768 / 480 — see "Website".

## Formats

| Format | Size | Margin / construction |
| --- | --- | --- |
| Instagram post | 1080 × 1080 | 65px margin |
| Instagram story | 1080 × 1920 | 65px margin; logo at y=485 |
| Carousel | 2160 / 3240 × 1080 | 1080 slides, continuous artwork across them |
| YouTube thumbnail | 1280 × 720 | 72px margin |
| YouTube channel art | 2560 × 1440 | Safe area centred (`BannerImage`) |
| YouTube avatar | 800 × 800 | Mark cropped past the circle |
| Wide banner (community cover, header strip, stage screen) | 1920 × 768 | Lime mark + two-line tagline, centred |
| Split banner | 1920 × 768 | Lime or navy text panel + tinted photo half |
| Profile avatar | 1080 × 1080 | Navy mark at 45% of the edge on white |
| Vertical poster / roll-up | 1088 × 1793 (85 × 140) | Brand, concert and release posters — see "Posters" |
| Announcement poster | A-format, 1240 × 1754 | White, sticker stack |
| Sticker | 1000 × 1000 | Tagline on the sticker gradient |
| Release cover | 3000 × 3000 | Mark only — see "Release covers" |
| Video frames | 1920 × 1080 | Release frame, premiere frame, end card |
| Slides | 1920 × 1080 | 60px margins |
| Business card | 50 × 90 mm, vertical | See "Brand carriers" |
| Badge | 86 × 54 mm | See "Brand carriers" |
| Letterhead | A4 | See "Brand carriers" |

Non-social formats are built at true size in `ui_kits/formats/`, social ones in `ui_kits/social/`.

## Posters, banners & stickers

**Brand poster (1088 × 1793).** Oxford blue + Pattern 2 tone-on-tone (`pattern-2-navy.svg`, `#112753`). Horizontal logo, lime mark + white wordmark, 109px tall, centred, top at y≈180. Kazakh tagline 116.7px, four lines, left-aligned at x≈137 (12.5% of the width), top at y≈600. Instagram glyph (lime) + handle in Nunito Sans 48.5px white, centred, at y≈1548. Scale to any poster size by ratio: logo width ≈ 38% of the poster width, tagline size ≈ 10.7%, side inset ≈ 12.5%.

**Concert poster (1088 × 1793).** `bw` photo sinking into black; horizontal lime/white logo 96px centred at the top; in the lower third, left-aligned at x=90: a Light kicker 76px ("большой концерт"), the artist in lime SemiBold uppercase 160px, "TOUR" Bold white next to the year in `OutlineText`, and a date · city · venue line at 48px, 70% white.

**Release poster (1088 × 1793).** Navy-deep `#143A85`, Pattern 2 at 7% white over the top 760px; logo top-left; "Новый релиз" Light + "Artist — Title" Bold, 120px white; lime pill "слушайте на всех площадках"; `VinylMockup` (cover 560px) at the foot.

**Wide banner (1920 × 768).** Oxford blue + Pattern 2. Lime compact mark 226px tall, 74px gap, then the tagline in two lines at 88.5px; the group centred both ways.

**Split banner (1920 × 768).** Half text panel, half tinted photo: lime panel + `lime` photo with oxford-blue rows, or navy panel + `mono` photo with outlined rows and a lime trace line. ExtraBold uppercase title 84px, 80px margins.

**Announcement poster (A-format, 1240 × 1754).** White, Pattern 3 at 5%; Kazakh title SemiBold + Russian Light, 124px; a four-sticker stack in the lower half.

**Sticker (1000 × 1000).** Sticker gradient, tagline 114.6px white with "key" also white, at 90/245. A second sticker type stacks black/white bands with one condensed uppercase word per band; three bands at most.

A poster carries one device beyond logo and title (outlined year, vinyl mock-up, split photo or sticker stack). Photo posters use the label's own photography; scale proportionally from these sizes.

## Release covers & video frames

**Covers (3000 × 3000).** The artwork, title lettering and artist name belong to the release; the brand typefaces are not required. Two constructions: a dark cinematic photo with one central object and chrome-gradient lettering across it, mark top-centre, artist small and tracked at the foot; or a light misty landscape with a thin, widely tracked title and the artist above it, mark bottom-right. The label's only presence is the **compact mark, single colour (white or near-black), ~5% of the edge (148px)** — centred about 10% from the top, or in the bottom-right corner ~5% in. Never the full logo, never both positions.

**Release video frame (1920 × 1080).** White; Pattern 3 in `#F2F2F2` bleeding off the left; the cover at 600px with a 60px radius (10% of its edge) at 130/240; the horizontal navy/ink logo 82.7px tall at 914/336.

**Premiere frame (1920 × 1080).** `bw` photo (an empty cinema screen, a stage) into black; lime/white logo top-left; artist SemiBold lime + track Light white, 130px, bottom-left.

**End card (1920 × 1080).** White, `StreamingCard` at native size, centred: 64px platform glyphs, "Слушайте" Nunito Sans 22px `#4D4D4D`, "На всех площадках" ExtraBold 33px `#1A1A1A`.

Whenever a cover appears inside another brand frame (post, page, slide), round it at 10% of its edge.

## Brand carriers

Templates for the stationery are in `ui_kits/formats/` (tab "Print & stationery").

**Stationery:**
- **Business card, 50 × 90 mm, vertical.** Front: white with Pattern 2 over the whole card (navy at 7%); Instagram glyph + handle centred at the top; the navy compact mark centred, about a third of the card's width; e-mail glyph + address centred at the bottom. Back: white; horizontal navy/ink logo centred at the top; name in Nunito Sans Regular, large, centred at mid-height with the role small and grey below; phone and e-mail rows with Tabler glyphs, left-aligned, in the lower quarter.
- **Badge, 86 × 54 mm, horizontal, navy lanyard.** White; Pattern 3 (navy at 7%) in the top-right corner; horizontal navy/ink logo top-left; name in Nunito Sans Bold on two lines; role in Regular light grey.
- **Letterhead, A4.** Horizontal navy/ink logo top-left; company details small, grey, right-aligned top-right; a hairline rule under the header; document title centred; body in Nunito Sans Regular, left-aligned; date bottom-left, signature and name bottom-right; Pattern 2 (navy at 7%) as a band along the bottom edge.
- **Notebooks.** Covers in the approved pairs: white with navy/ink logo, lime with navy/ink, oxford blue with lime/white, near-black with indigo/white — logo left-aligned and vertically centred.

**Apparel:** a varsity-style "KEY" chest print with a light outline on a near-black hoodie; the compact mark as an oversized window filled with photography on a light tee; the horizontal logo embroidered on a black cap, with "KEY" on the strap.

**Merchandise:** a natural-canvas shopper printed with the tagline sticker and a small horizontal logo beneath; a vinyl sleeve in lime with an oversized cropped mark and a grey tracklist inner sleeve ("TRACKLIST", Nunito Sans Bold, numbered "01 TRACK"); mugs in black and white with a tea-tag-shaped label carrying the mark in an approved pair.

**Signage:** outdoor — a white lightbox with the horizontal navy/ink logo top-left, the service line in Nunito Sans Regular and a faint oversized mark bleeding off the right; indoor — the mark as a neon outline beside the wordmark as white dimensional letters on a dark wall.

## Instagram & YouTube

Templates: `ui_kits/social/` (`gallery.html` shows every design). Built from the devices in "Signature devices".

**Posts (1080 × 1080)** — logo top-left at 65px (or the mark top-centre), title top-left at y≈225 or bottom-left 70px up:
1. **Challenge / news** — white, Pattern 4 chevrons at ~4.5% in the lower half; a cut-out subject or an object mock-up rising from the bottom edge; navy-deep Regular title 104–112px, kicker 44px with one Bold word; lime "листайте карусель →" pill on carousels.
2. **Photo report / success story / tour** — `bw` photo sinking into black; a Light or Regular kicker; one giant line — uppercase word, lime artist name, or "TOUR" solid + year outlined.
3. **Contest** — navy-deep, an outlined word wall ("КОНКУРС" ×5, 14% white) behind a product cut-out; Light + Bold title centred.
4. **Interview** — navy-deep + Pattern 2 (7% white) + a colour photo band at the foot; the cut-out subject breaks out of the band over the pattern.
5. **Backstage** — `bw` studio photo darkened at the top; Light + Bold title centred; lime swash; "backstage" ticker along the bottom edge.
6. **New releases** — navy-deep + Pattern 2 band; vinyl mock-up (cover, tracklist sleeve, vinyl with lime label).
7. **Icon badge** — one Tabler glyph at 640px in a 960px lime ring with a 60px black stroke.

**Stories (1080 × 1920)** — snippet: photo sinking into black, logo at y=485, lime `snippet` pill or a `snippet` ticker, lime artist name + white track in uppercase.

**Carousels** — announcement: white, Pattern 3 at 5%, a sticker stack (lime burst seal and oxford-blue circle with circular text, near-black and light-blue plates), then one slide of copy per language with a running header (logo + URL).

**YouTube thumbnails (1280 × 720)** — a full-bleed title bar from the left edge (`HighlightTitle`): lime on a B&W photo, white on navy-deep + Pattern 2 with a cut-out overlapping the bar; a heavy-stroked content label ("backstage") top-right.

**Channel:** the banner carries the Kazakh tagline. The 800 × 800 avatar crops the mark past all four edges of the circle — the one place the mark is cropped.

Headlines on social are lime, white or navy-deep; grounds are white, near-black, navy-deep or photo — never violet.

## Presentations

One slide system; templates in `slides/` (see its README).

- **Typeface:** Nunito Sans, tracked `-0.03em`.
- **Grid:** 1920×1080, 60px margins.
- **Header:** `DeckHeader` — 60px logo in the approved pair for the ground, optional section label + folio, outlined handle pill.
- **Titles:** ExtraBold 80px uppercase at y=200 — lime on navy, oxford blue on white and lime.
- **Rhythm:** alternate white and navy slides; vary layouts across a deck — cover, statement, bento, list, figures, split, band, mosaic. A deck of identical dark slides is wrong.
- **Grounds:** navy gradient (12% mark watermark, soft lime glow), white, lime and pale-lime split panels, tinted photo halves, bands and mosaics (see "Photography"); max two per slide.
- **Blocks:** on navy, glass — `GlassRow` lists, `GlassPanel` tiles; on white, `NavyCard` bento or oxford-blue `GlassRow`s; on lime, oxford-blue rows; on pale lime, `#DEFF66` rows. 16px radius, 10px apart.
- **Cover:** white with KEY / ENTERTAINMENT at 233px Bold, the tagline and a Pattern 3 band at 20%.

## Website

`ui_kits/website/` is a responsive landing page built from the slide layouts. Rules:

- **Header:** white, sticky, `--web-header-h` tall; navy/ink logo 36px left; Nunito Sans SemiBold 16px nav; handle pill + one lime `Button` right. Below 1024px the nav becomes a burger menu.
- **Hero:** the slide cover — white, Pattern 3 navy band at 20%, KEY / ENTERTAINMENT Bold uppercase oxford blue at hero tracking, tagline, one `dark` + one `outline` button.
- **Bands:** a duotone photo band with a lime headline; split sections (text + `mono` photo half) that stack photo-first below 768px.
- **White sections:** about (title + intro and a bento of `NavyCard`s), audiences (oxford-blue `GlassRow`s + `mono` half), releases (`ReleaseCover` + `StreamingCard`).
- **Navy sections:** gradient, mark watermark and lime glow; a section label + folio, lime uppercase title, then services (`GlassPanel` + icon), figures (`GlassPanel` lime figures + `GlassRow` list), packages (`GlassPanel` row + custom `GlassRow`), contacts (`GlassRow`s, lime URL).
- **Footer:** oxford blue + Pattern 2, lime/white logo, Kazakh tagline, monochrome lime platform glyphs.
- One lime primary button per view. White and navy alternate; never violet grounds or tints.
- Text never sits on an untreated photo; body copy never below 16px.

## Backgrounds & patterns

Four patterns, each a distinct motif:

1. **Pattern 1** (`pattern-1.svg`) — diagonal stripes: a square cut on the diagonal, filled with a lime → oxford-blue gradient, repeated on a 108.17px grid. Decorative bands on light pages.
2. **Pattern 2** (`pattern-2.svg` tile, `pattern-2-tile.svg` single cut-out) — small mark-shaped cut-outs, 28.76px, rows 28.76px apart with every other row offset half a step: repeat tile 115.056 × 57.528. Tone-on-tone on oxford blue (`pattern-2-navy.svg`, `#112753`), 7% white on navy-deep, 7% navy on white.
3. **Pattern 3** (`pattern-3*.svg`) — a grid of music notes. Lime-deep on lime, off-white or 5% navy on white, 20% navy as the cover band.
4. **Pattern 4** (`pattern-4*.svg`) — tiled chevrons; ~4.5% navy on white social posts.

Navy slides and sections tile the mark (`pattern-deck-tile*.svg`) at 12% in `mix-blend-mode: overlay` — barely visible, with one 754px lime circle blurred into a soft glow (≈260px blur) in a corner — a light source, never a shape behind text. Brandbook chapter pages bleed one oversized mark off the left edge at 20% (`PatternField`).

Icons are never used as decoration. The only illustration style is an engraved, cobalt-tinted object on promo posts (see "Signature devices").

## Photography

Live-music, studio and artist photography: high-contrast, often motion-blurred, never warm filters or grain. Every photo that carries type or sits in a layout takes one treatment (`Photo` component):

| Treatment | Recipe | Where |
| --- | --- | --- |
| `mono` — cobalt monotone | greyscale + `#0C2350` in `mix-blend-mode: color`; whites stay white, shadows reach `#071E4B` | Slides: full-bleed bands under a title on white, photo mosaics, the photo half of navy and pale splits; website splits |
| `duotone` — deep navy | the photo + `#0C2350` in `mix-blend-mode: color`; usually 7px blur and the navy top fade, lime headline over it | Statement bands on slides and the website |
| `lime` — lime monotone | greyscale + `#D3FF33` in `mix-blend-mode: color`; blacks stay black, light turns acid lime | The photo half of a lime split |
| `bw` — black & white | greyscale, brightness 0.82, contrast 1.08; `fade="black"` sinks the lower half into `#0D0D0D` | Instagram posts, stories, thumbnails, concert posters, premiere frames |
| Colour | untreated, only under a cut-out or as a band | Interview posts, thumbnails, snippet stories |
| Scrim / soft scrim / blur + scrim | 50% / 37% black; 8px blur + 50% black | Logo on photo, thumbnails, logo specimens |

One treatment per artwork. `mono` and `duotone` belong to slides and the website; `bw` and colour to social and event posters. A thin lime line may trace one contour of a `mono` photo (a record's edge, a stage light); nothing else is drawn on photos.

## Signature devices

Use one per artwork beyond logo and title.

| Device | Parameters | Component / template |
| --- | --- | --- |
| Cut-out subject | Background-removed PNG rising from the bottom edge, or breaking out of a photo band over a pattern ground; no outline, no shadow | `ui_kits/social/Posts.jsx` |
| B&W into black | `bw` photo; bottom 55% fades to `#0D0D0D`; headline in the dark zone | `Photo fade="black"` |
| Giant line | One line at 150px (1080 frame): uppercase word, lime name, or solid word + outlined number | `OutlineText` |
| Outlined word wall | One word repeated in 4–5 rows, 230px, 2px stroke at 14% white, cropped at both edges, behind a cut-out | `OutlineText` |
| Ticker | One content word repeated edge to edge, Black weight, lime fill with a dark stroke (9% of size), along the bottom edge or above a story title | `Ticker` |
| Hand-drawn swash | One loose lime stroke with an end loop under a Bold line | `Swash` |
| Swipe pill | Lime pill "листайте карусель →" under the title of a carousel cover | `Tag` |
| Sticker stack | 2–4 overlapping stickers: lime 24-point burst and oxford-blue circle with circular uppercase text, near-black plate with lime caps, light-blue plate with navy caps; slight rotations | `Sticker` |
| Highlight bar | Full-bleed bar from the left edge, ~75% wide, Light + Bold lines; lime on B&W, white on navy | `HighlightTitle` |
| Object mock-ups | Vinyl (cover + tracklist sleeve + vinyl with lime label), newspaper, video player, hoodie; the only objects that may carry `--shadow-device` | `VinylMockup` |
| Pattern grounds | Pattern 4 chevrons at ~4.5% on white; Pattern 2 at 7% white on navy-deep; Pattern 3 at 5% on white carousels | `ui_kits/social/Posts.jsx` |
| Split panel | Half text panel + half tinted photo: navy + `mono` (outlined rows, lime trace line), lime + `lime` photo (oxford-blue rows), pale lime `#F4FFCC` + `mono` (`#DEFF66` rows); lime handle pill on the photo | `SplitSlide` |
| Navy-card bento | Navy gradient cards with watermark, lime uppercase titles, 240px lime icons, bleeding off a white slide | `NavyCard`, `AboutSlide` |
| Photo band / mosaic | `mono` band under a title on white; mosaic of 16px-radius `mono` tiles beside a light card | `PhotoIntroSlide`, `MosaicSlide` |
| Release cover | Full-bleed cinematic photo, bespoke title lettering, small mark top-centre or bottom-right, artist name small and tracked | `ReleaseCover` |
| Engraved illustration | Pencil/engraving-style object tinted cobalt, with a white comic burst carrying a hard cobalt offset shadow — promo posts only | — (the label's artwork) |

## Radii, borders, cards, shadows

Radii are specific — copy them, don't normalise:
`5px` social crop frame · `8px` sticker plates in rows · `10px` deck content block · `12px` service card · `16px` rows, panels, mosaic tiles, streaming card · `30px` navy cards, outlined logo specimen · `40px` logo colour tile · `54px` colour swatch · `999px` pills and buttons · `50%` lime glow · 10% of the edge for covers inside frames.

**No shadows** except on object mock-ups (`--shadow-device`). Borders appear only as the 2px pill outline, the 2px outlined row, the 1px outlined logo specimen and clear-space diagram rules. Cards are separated by air (10px), never by lines.

Transparency at stated values only: `.05` glass rows, `.07` patterns on navy-deep and white, `.12` watermark, `.2` pattern wash and cover band, `.37` / `.5` scrims, `.6` captions and outlines, `.7`–`.75` secondary copy on navy. Blur only on photos (7–8px) and the lime glow — never frosted glass behind UI.

## Interaction & motion

- **Hover:** shift the ground one step — lime → `#CEFF1A`, oxford blue → `#143A85`, outline → 6% oxford-blue wash. Never scale, never shadow.
- **Press:** darken — lime → `#A0CC00`, oxford blue → `#07132C`.
- **Transitions:** `180ms cubic-bezier(.2,0,.2,1)` on colour and opacity only. Fades, never slides. No parallax.
- **Focus:** 2px outline at 2px offset — lime on dark grounds, oxford blue on light.
- **Respond on press:** the press state appears on pointer-down for mouse, touch and pen; hover is mouse-only so it never sticks after a tap; no browser tap highlight.
- **Hit areas:** at least 44×44px for every link and button — extend small targets (icons, text links) with padding plus a matching negative margin or a transparent `::after`, never by enlarging the drawing.
- **Anything that looks clickable is clickable:** contact rows are links; menus close on Escape, on a link, and when the layout returns to desktop; the page behind an open full-screen menu does not scroll.
- **User preferences:** `prefers-reduced-motion` drops transitions and smooth scrolling; `prefers-reduced-transparency` makes glass rows solid (`#1C3260`); `prefers-contrast: more` raises secondary text to full strength. The default rendering does not change.

---

# Iconography

Two icon families in `components/icons/icon-data.js`; render with `<Icon name="…" />`. Never mix families in one artefact.

- **Tabler Icons — outline, 30 glyphs.** 2px stroke on a 24px grid, round caps, single colour. For service cards, social posts (one glyph at 640px in a ring), stationery, platform rows and the website. Names: `TablerIconMicrophone`, `TablerIconHeadphones`, `TablerIconPlaylistAdd`, `TablerIconRadio`, `TablerIconMusicBolt`, `TablerIconWaveSawTool`, `TablerIconEdit`, `TablerIconSchool`, `TablerIconStar`, `TablerIconUserCheck`, `TablerIconMusic`, `TablerIconVinyl`, `TablerIconPlaylist`, `TablerIconPlayerTrackNext`, `TablerIconFlame`, `TablerIconNews`, `TablerIconUser`, `TablerIconUsers`, `TablerIconMail`, `TablerIconMailOpened`, `TablerIconMailForward`, `TablerIconAddressBook`, `TablerIconPhoneCall`, `TablerIconQuestionMark`, `TablerIconBrandSpotify`, `TablerIconBrandYoutube`, `TablerIconBrandInstagram`, `TablerIconBrandTiktok`, `TablerIconBrandTelegram`, `TablerIconBrandVk`.
- **Huge-icons — solid, 17 glyphs.** For slides: service tiles, card headings, navy cards (e.g. `HugeIconUserSolidUser`). Names all begin `HugeIcon…`.

No icon font, no sprite sheet, no emoji, no Unicode symbols as icons. Platform logos in their own colours belong to the platforms; inside the brand use the monochrome Tabler brand glyphs. When a glyph is missing, take it from Tabler Icons outline (`@tabler/icons`, stroke 2 at 24), except on slide tiles, which use Huge-icons solid.

---

# Notes

- **Fonts** load from Google Fonts. Licensed cuts go into `assets/fonts/` with an updated `tokens/fonts.css`.
- **Photography.** `assets/images/photo-placeholder.svg` and `cutout-placeholder.svg` stand in for previews; use the label's own artist, studio and concert photos, cut-outs as background-removed PNGs.
- **Contacts and copy.** Templates carry placeholders (`@account`, `name@company.com`, `www.site.kz`, sample artist and package names) — replace them per artefact.

# License

© 2026 Key Entertainment. All rights reserved — see `LICENSE`. No part of this repository may be copied, modified, distributed or used without written permission from Key Entertainment. Third-party icons, fonts and libraries remain under their own licences — see `THIRD_PARTY_NOTICES.md`.
