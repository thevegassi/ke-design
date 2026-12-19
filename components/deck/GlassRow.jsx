import React from 'react';

/* Content row on a dark ground: 16px radius, rgba(255,255,255,.05) fill,
   30px padding, Nunito Sans Regular 32px / 1.1 at the deck tracking. The only
   list style of the system: lists always sit on navy, never on light grounds.
   `caption` adds a second, 60%-opacity line (e.g. an audience and its benefit). */
export function GlassRow({ children, caption, size = 32, ink = 'var(--ke-white)', scale = 1, style, ...rest }) {
  const u = (n) => n * scale;
  const t = { textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', fontWeight: 400, fontSize: u(size), lineHeight: 1.1, letterSpacing: 'var(--tracking-deck)', color: ink, textWrap: 'pretty' };
  return (
    <div style={{ borderRadius: u(16), background: 'var(--surface-row-glass)', padding: u(30), display: 'flex', flexDirection: caption ? 'column' : 'row', gap: u(caption ? 14 : 10), alignItems: caption ? 'stretch' : 'center', boxSizing: 'border-box', ...style }} {...rest}>
      <span style={{ ...t, flexGrow: 1 }}>{children}</span>
      {caption ? <span style={{ ...t, opacity: 0.6 }}>{caption}</span> : null}
    </div>
  );
}
export default GlassRow;
