A rounded list row — the 2025 deck's replacement for bullet lists. Stack 2–4 of them, 10px apart.

```jsx
<ListChip title="миллионы слушателей" />                                   // inside a periwinkle card
<ListChip title="контролирует повестку" background="var(--ke-blue-100)" />  // inside a blue-50 card
<ListChip title="начинающих артистов" subtitle="старт и быстрый рост"
  background="var(--ke-blue-600)" ink="var(--ke-lavender)" />               // audience ramp, step 1
```

The audience ramp runs darker downwards: `--ke-blue-600` → `--ke-navy-deep` → `--ke-oxford-blue`, all with lavender text.
