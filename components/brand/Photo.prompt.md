A photo ground with the brand's photo treatments. Every photo that carries type or a logo goes through one of these.

```jsx
<Photo src={img} treatment="scrim" style={{ width: 1080, height: 1080 }} />         // logo / type over a photo
<Photo src={img} treatment="scrim-soft" style={{ width: 1280, height: 720 }} />     // YouTube thumbnail
<Photo src={img} treatment="duotone" blur={7} fade style={{ height: 784 }}>…</Photo> // 2025 deck & website hero
<Photo src={img} treatment="blur-scrim" style={{ height: 200 }} />                   // logo specimen on photo
```

- Duotone is the photo plus a `#0C2350` layer in `mix-blend-mode: color` — it keeps the photo's light and recolours it navy. Lime outline strokes may be drawn over it; nothing else.
- Never put type on an untreated photo. Never use warm filters or grain.
- Use real artist / studio / concert photography only. `assets/images/photo-placeholder.svg` is a stand-in for previews.
