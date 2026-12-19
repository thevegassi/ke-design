The list row of the system: a translucent white row on the navy gradient (English deck). Use it for every list — services, audiences, benefits, package contents, contacts. Lists always sit on a navy ground; there are no pastel list chips, bordered or shadowed cards.

```jsx
<GlassRow>Uploading releases to Spotify, Apple Music, YouTube Music, TikTok and other platforms</GlassRow>
<div style={{ display: 'flex', gap: 10 }}>
  <GlassRow style={{ flex: 1 }}>Posting and updating artist profiles</GlassRow>
  <GlassRow style={{ flex: 1 }}>Obtaining access to official artist cards</GlassRow>
</div>
<GlassRow caption="старт и быстрый рост">начинающих артистов</GlassRow>
<GlassRow scale={0.6}>…</GlassRow>   {/* web sections */}
```

Rows stack with a 10px gap. Ground is always `rgba(255,255,255,.05)` — never a solid fill, never a border. For tiles (figures, services, packages) use `GlassPanel`.
