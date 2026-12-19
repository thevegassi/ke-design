import React from 'react';

/* Bento figure tile from the 2025 deck: periwinkle ground, 60px padding,
   Bold 100px figure at line-height 0.7, Regular 48px label, both -0.03em. */
export function StatTile({ value, label, background = 'var(--ke-periwinkle)', ink = 'var(--ke-oxford-blue)', radius = 0, scale = 1, style, ...rest }) {
  const u = (n) => n * scale;
  const t = { fontFamily: 'var(--font-display)', letterSpacing: '-0.03em', whiteSpace: 'nowrap' };
  return (
    <div style={{ background, color: ink, padding: u(60), display: 'flex', flexDirection: 'column', gap: u(20), boxSizing: 'border-box', borderRadius: typeof radius === 'number' ? u(radius) : radius, ...style }} {...rest}>
      <span style={{ ...t, fontWeight: 700, fontSize: u(100), lineHeight: 0.7, paddingTop: u(15) }}>{value}</span>
      <span style={{ ...t, fontWeight: 400, fontSize: u(48), lineHeight: 1.1 }}>{label}</span>
    </div>
  );
}
export default StatTile;
