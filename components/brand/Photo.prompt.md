A photo ground with the brand's photo treatments. Every photo that carries type or a logo goes through one of these.

```jsx
<Photo src={img} treatment="scrim" style={{ width: 1080, height: 1080 }} />         // logo / type over a photo
<Photo src={img} treatment="scrim-soft" style={{ width: 1280, height: 720 }} />     // YouTube thumbnail
<Photo src={img} treatment="duotone" blur={7} fade style={{ height: 784 }}>…</Photo> // 2025 deck: band with lime headline
<Photo src={img} treatment="mono" style={{ height: 660 }} />                         // English deck: band under a title, mosaic tiles
<Photo src={img} treatment="blur-scrim" style={{ height: 200 }} />                   // logo specimen on photo
```

- `duotone` (2025 deck) is the photo plus a `#0C2350` layer in `mix-blend-mode: color` — deep navy, usually with blur and the top fade, carrying a lime headline. Lime outline strokes may be drawn over it.
- `mono` (English deck) is the photo in greyscale plus `#0C2350` in `mix-blend-mode: color` (pixel-matched to the English deck) — a light cobalt monotone, whites stay white. Carries no type: it sits under a title on white (full-bleed band) or in a mosaic of 16px-radius tiles.
- Combine them: `mono` for informational pages on white, `duotone` + fade for statement bands with a headline; one treatment per slide.
- Never put type on an untreated photo. Never use warm filters or grain.
- Use real artist / studio / concert photography only. `assets/images/photo-placeholder.svg` is a stand-in for previews.
