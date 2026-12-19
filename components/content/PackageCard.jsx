import React from 'react';

/* Service-package card from the client-segments deck: square corners, 30px
   padding, 30px gap. Heading = Regular kicker + Bold “name” in the tone's
   accent (Manrope 32px); bullets = 12px dot + Manrope 24px. The `custom` tone
   is the full-width royal-blue card with a lime heading and white copy. */
const TONES = {
  blue: { bg: 'var(--ke-blue-50)', accent: 'var(--ke-navy-deep)' },
  violet: { bg: 'var(--ke-lavender)', accent: 'var(--ke-violet-ink)' },
  grey: { bg: 'var(--ke-off-white)', accent: 'var(--ke-grey-700)' },
  lime: { bg: 'var(--ke-lime-100)', accent: 'var(--ke-lime-ink)' },
  custom: { bg: 'var(--ke-blue-500)', accent: 'var(--ke-lime)' },
};
export function PackageCard({ name, kicker = 'пакет', items = [], tone = 'blue', children, scale = 1, style, ...rest }) {
  const u = (n) => n * scale;
  const t = TONES[tone];
  const custom = tone === 'custom';
  const body = { fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: u(24), lineHeight: 1.25, color: custom ? 'var(--ke-white)' : 'var(--ke-near-black)', margin: 0 };
  return (
    <div style={{ background: t.bg, padding: u(30), display: 'flex', flexDirection: 'column', gap: u(30), boxSizing: 'border-box', ...style }} {...rest}>
      <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: u(32), lineHeight: 1.2, color: t.accent }}>
        <span style={{ fontWeight: 400 }}>{kicker}</span>{custom ? ' ' : <br />}
        <span style={{ fontWeight: 700 }}>“{name}”</span>
      </p>
      {items.length ? (
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: u(24) }}>
          {items.map((it, i) => (
            <li key={i} style={{ display: 'flex', gap: u(12), alignItems: 'flex-start' }}>
              <span aria-hidden="true" style={{ width: u(12), height: u(12), borderRadius: '50%', background: t.accent, flexShrink: 0, marginTop: u(7) }} />
              <span style={body}>{it}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {children ? <p style={body}>{children}</p> : null}
    </div>
  );
}
export default PackageCard;
