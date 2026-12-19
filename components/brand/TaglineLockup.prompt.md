The Kazakh tagline — the brand's signature line on posters, banners, stickers and the YouTube channel art.

```jsx
<TaglineLockup size={116.747} />                                  // vertical poster, on oxford blue
<TaglineLockup layout="wide" size={35} />                         // 1920×768 banner, right of the lime mark
<TaglineLockup size={114.6} accent="var(--ke-white)" />           // gradient sticker: "key" stays white
```

- Always IBM Plex Sans (`--font-tagline`): Regular for the line, SemiBold Italic for "key". This is the only place IBM Plex Sans is used.
- Left-aligned, line-height 1.25. Never translate it, re-break it differently, or set "key" upright.
- The English tagline ("your partner in the world of music") is for English presentations; the Russian one ("Ваш партнер в мире музыки") for Russian covers and the website.
