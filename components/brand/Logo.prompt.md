The Key Entertainment logo — use it for any header, cover, thumbnail, poster or social frame that needs the brand signature.

```jsx
<Logo height={60} color="var(--ke-logo-ink)" markColor="var(--ke-oxford-blue)" />   // light grounds
<Logo height={60} color="var(--ke-white)" markColor="var(--ke-lime)" />              // oxford blue
<Logo variant="stacked" height={120} color="var(--ke-white)" markColor="var(--ke-lime)" />
<Logo variant="mark" height={120} color="var(--ke-lime)" />
```

- Three lockups: `full` (horizontal, 454.951×120), `stacked` (mark centred over KEY / ENTERTAINMENT, 310.525×216.897) and `mark` (compact mark, 1064.749×1080).
- Clear space is **1/3 of the logo height on all four sides** (brandbook p.03). Nothing else enters it.
- `color` paints the wordmark (and the mark, unless `markColor` is set). `markColor` paints the mark alone.
- The six approved pairs — use exactly these:

  | Ground | Mark (`markColor`) | Wordmark (`color`) |
  |---|---|---|
  | `#F2F2F2` off-white (or white) | `#0C2350` | `#030A16` `--ke-logo-ink` |
  | `#D3FF33` lime | `#0C2350` | `#030A16` |
  | `#9F96FF` tropical indigo | `#0C2350` | `#030A16` |
  | `#0C2350` oxford blue | `#D3FF33` | `#FFFFFF` |
  | `#0D0D0D` near-black | `#9F96FF` | `#FFFFFF` |
  | photo, 8px blur + 50% black | `#FFFFFF` | `#FFFFFF` |

- Single-colour fallbacks (one-ink print, embossing, small favicons): all-black `#0D0D0D` on `#F2F2F2`, all-white on `#0D0D0D`.
- Never: white logo on lime, a dark logo on oxford blue, a mark colour outside the brand palette, transparency, shadow, outline, or a stretched/re-set wordmark.
- Ready-made SVGs for every pair are in `assets/logo/` (`logo-horizontal-*`, `logo-stacked-*`, `logo-mark-*`).
