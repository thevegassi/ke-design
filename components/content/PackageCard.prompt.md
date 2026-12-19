A service-package card — four tinted tiers side by side, then one full-width "custom" card underneath.

```jsx
<div style={{ display: 'flex', gap: 16 }}>
  <PackageCard tone="blue"   name="Старт" items={[…]} />
  <PackageCard tone="violet" name="Профессионал" items={[…]} />
  <PackageCard tone="grey"   name="Управление карьерой" items={[…]} />
  <PackageCard tone="lime"   name="Полный цикл" items={[…]} />
</div>
<PackageCard tone="custom" name="Кастом">Пакет услуг, полностью адаптированный под…</PackageCard>
```

- Tier order is always blue → violet → grey → lime (entry → full service). Cards have **square corners** and equal heights; gap 16px.
- Set in Manrope. Kicker Regular, name Bold, both 32px in the tier's accent; bullets 24px near-black with a 12px dot in the accent.
- Page frame: brandbook grid (108px margin), title Manrope Bold 72px `#143A85` at the top-left, intro Manrope 24px `#1A1A1A`, 48px above the cards.
