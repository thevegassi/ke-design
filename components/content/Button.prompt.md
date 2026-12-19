Pill button for websites and other interactive work.

```jsx
<Button>Отправить демо</Button>
<Button variant="outline">Наши услуги</Button>
<Button variant="dark" href="#contacts">Связаться</Button>
```

- One `primary` (lime) per view; it is the only lime fill on a lime-free section. On a lime ground use `dark`.
- Labels are sentence case, a verb first, no terminal period, no icon unless it's an arrow or a platform glyph.
- Hover lifts the ground one step (lime → `#CEFF1A`), press darkens it (→ `#A0CC00`); 180ms colour fade, no scale, no shadow. Focus: 2px outline offset 2px, lime on dark grounds, oxford blue on light.
