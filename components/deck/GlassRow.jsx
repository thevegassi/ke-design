import React from 'react';

/* Content row on a dark slide: 16px radius, rgba(255,255,255,.05) ground,
   30px padding, Nunito Sans Regular 36px / 1.1 at the deck tracking. The dark
   counterpart of ListChip. */
export function GlassRow({ children, size = 36, ink = 'var(--ke-white)', style, ...rest }) {
  return (
    <div style={{ borderRadius: 16, background: 'var(--surface-row-glass)', padding: 30, display: 'flex', gap: 10, alignItems: 'flex-start', boxSizing: 'border-box', ...style }} {...rest}>
      <span style={{ flexGrow: 1, fontFamily: 'var(--font-deck)', fontWeight: 400, fontSize: size, lineHeight: 1.1, letterSpacing: 'var(--tracking-deck)', color: ink, textWrap: 'pretty' }}>{children}</span>
    </div>
  );
}
export default GlassRow;
