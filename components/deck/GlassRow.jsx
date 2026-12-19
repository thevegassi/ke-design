import React from 'react';

/* Content row on a dark ground: 16px radius, rgba(255,255,255,.05) fill,
   30px padding, Nunito Sans Regular 32px / 1.1 at the deck tracking. The only
   list style of the system. `caption` adds a second, 60%-opacity line (e.g. an
   audience and its benefit). `ground="light"` is the same row on a white
   ground: a solid oxford-blue fill (the 2025 deck's white slides, re-set in the
   brand's core colours). `ground="lime"`: a #DEFF66 row with oxford-blue type
   on a pale-lime panel. `variant="outline"`: no fill, a 2px white 60% outline
   (2025 deck, on navy panels next to a photo). */
export function GlassRow({ children, caption, ground = 'dark', variant = 'fill', size = 32, ink = 'var(--ke-white)', scale = 1, style, ...rest }) {
  const u = (n) => n * scale;
  const tint = ground === 'lime' ? 'var(--ke-oxford-blue)' : ink;
  const t = { textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', fontWeight: 400, fontSize: u(size), lineHeight: 1.1, letterSpacing: 'var(--tracking-deck)', color: tint, textWrap: 'pretty' };
  return (
    <div style={{ borderRadius: u(16), background: variant === 'outline' ? 'transparent' : ground === 'light' ? 'var(--ke-oxford-blue)' : ground === 'lime' ? 'var(--ke-lime-200)' : 'var(--surface-row-glass)', boxShadow: variant === 'outline' ? `inset 0 0 0 ${Math.max(1, u(2))}px rgba(255,255,255,.6)` : 'none', padding: u(30), display: 'flex', flexDirection: caption ? 'column' : 'row', gap: u(caption ? 14 : 10), alignItems: caption ? 'stretch' : 'center', boxSizing: 'border-box', ...style }} {...rest}>
      <span style={{ ...t, flexGrow: 1 }}>{children}</span>
      {caption ? <span style={{ ...t, opacity: 0.6 }}>{caption}</span> : null}
    </div>
  );
}
export default GlassRow;
