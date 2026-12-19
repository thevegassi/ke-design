import React from 'react';

/* Outlined handle pill from the 2025 deck header: 2px border, 60px tall,
   24px side padding, Nunito Sans Regular 36px at -0.03em. */
export function HandlePill({ children = '@account', color = 'var(--ke-oxford-blue)', scale = 1, style, ...rest }) {
  const u = (n) => n * scale;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', height: u(60), padding: `0 ${u(24)}px`, borderRadius: 999, boxShadow: `inset 0 0 0 ${Math.max(1, u(2))}px currentColor`, color, textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: u(36), letterSpacing: '-0.03em', lineHeight: 1, whiteSpace: 'nowrap', ...style }} {...rest}>{children}</span>
  );
}
export default HandlePill;
