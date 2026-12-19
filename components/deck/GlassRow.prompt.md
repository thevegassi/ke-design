The list row of the system: a translucent white row on the navy gradient (English deck). Use it for every list — services, audiences, benefits, package contents, contacts. On navy it is glass; on a white ground pass `ground="light"` for a solid oxford-blue row (white text, lime accents). There are no pastel or violet list chips, bordered or shadowed cards.

```jsx
<GlassRow>Uploading releases to Spotify, Apple Music, YouTube Music, TikTok and other platforms</GlassRow>
<div style={{ display: 'flex', gap: 10 }}>
  <GlassRow style={{ flex: 1 }}>Posting and updating artist profiles</GlassRow>
  <GlassRow style={{ flex: 1 }}>Obtaining access to official artist cards</GlassRow>
</div>
<GlassRow caption="старт и быстрый рост">начинающих артистов</GlassRow>
<GlassRow ground="light" caption="старт и быстрый рост">начинающих артистов</GlassRow>  {/* on white */}
<GlassRow scale={0.6}>…</GlassRow>   {/* web sections */}
```

On the pale-lime panel use `ground="lime"` (#DEFF66 rows, oxford-blue type); on a navy split panel `variant="outline"` gives the 2025 deck's outlined rows.

Rows stack with a 10px gap. Fill is `rgba(255,255,255,.05)` on navy and `#0C2350` on white — never a tint, never a border. For tiles (figures, services, packages) use `GlassPanel`.
