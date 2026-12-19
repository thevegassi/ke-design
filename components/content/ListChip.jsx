import React from 'react';

/* List row from the 2025 deck: 16px radius, 24px padding, SemiBold 36px title
   (line-height 1.1, -0.03em) with an optional 50%-opacity subtitle. Stack chips
   10px apart. */
export function ListChip({ title, subtitle, background = 'var(--ke-lavender)', ink = 'var(--ke-oxford-blue)', scale = 1, style, ...rest }) {
  const u = (n) => n * scale;
  const t = { fontFamily: 'var(--font-display)', fontSize: u(36), lineHeight: 1.1, letterSpacing: '-0.03em' };
  return (
    <div style={{ background, color: ink, borderRadius: u(16), padding: u(24), display: 'flex', flexDirection: 'column', gap: u(12), boxSizing: 'border-box', width: '100%', ...style }} {...rest}>
      <span style={{ ...t, fontWeight: 600 }}>{title}</span>
      {subtitle ? <span style={{ ...t, fontWeight: 400, opacity: 0.5 }}>{subtitle}</span> : null}
    </div>
  );
}
export default ListChip;
