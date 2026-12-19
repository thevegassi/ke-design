Renders any glyph from the brand icon set.

```jsx
<Icon name="TablerIconMusic" size={32} style={{ color: 'var(--ke-oxford-blue)' }} />
<Icon name="HugeIconInterfaceSolidCheck" size={48} style={{ color: 'var(--ke-lime)' }} />
```

Two families, used in different places — keep them apart:
- **Tabler outline** (`TablerIcon*`, 30 glyphs) — service cards, social posts, stationery, platform rows, the website. 2px stroke at 24.
- **Huge-icon solid** (`HugeIcon*`, 17 glyphs) — slide tiles, card headings and navy cards.

Icons paint with `currentColor`. `Icon.d.ts` is the full name index.
