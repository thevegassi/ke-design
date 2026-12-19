The tile of the system: the English deck's glass card on navy. Use it for figures, business lines and service packages. It always sits on `--surface-deck` (or another navy ground), next to `GlassRow` lists — never on white, lime or indigo.

```jsx
<GlassPanel value="30 000 000+">прослушиваний</GlassPanel>                          // figure
<GlassPanel icon="HugeIconUserSolidUser" title="Music Label">A&R и развитие артистов</GlassPanel>  // service
<GlassPanel title="Старт" titleInk="var(--ke-lime)" items={['Дистрибуция на все площадки', 'Базовый мастеринг']} />  // package
<GlassPanel scale={0.6} … />                                                          // web sections
```

Tiles sit 10px apart in a row or grid (`align-items: stretch`). A full-width extra (e.g. a custom package) is a `GlassRow` below the grid with a lime lead-in.
