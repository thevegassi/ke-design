import React from 'react';
import { Icon } from '../icons/Icon.jsx';

/* Glass tile on a dark ground (English deck: services and numbers slides).
   16px radius, rgba(255,255,255,.05) fill, 40px padding, 24px gap. Content,
   top to bottom, all optional: a lime icon (64px), a lime figure (Bold 130 /
   0.9, hero tracking), a title (SemiBold 40, lime or white), body copy and a
   list of items with lime dots (Regular 32 / 1.1, white). `ground="light"`
   swaps the glass for a solid oxford-blue fill on white grounds. */
export function GlassPanel({ ground = 'dark', icon, value, title, titleInk = 'var(--ke-white)', items = [], children, scale = 1, style, ...rest }) {
  const u = (n) => n * scale;
  const t = { textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', letterSpacing: 'var(--tracking-deck)', margin: 0 };
  const body = { ...t, fontWeight: 400, fontSize: u(32), lineHeight: 1.1, color: 'var(--ke-white)', textWrap: 'pretty' };
  return (
    <div style={{ borderRadius: u(16), background: ground === 'light' ? 'var(--ke-oxford-blue)' : 'var(--surface-row-glass)', padding: u(40), display: 'flex', flexDirection: 'column', gap: u(24), boxSizing: 'border-box', ...style }} {...rest}>
      {icon ? <Icon name={icon} size={u(64)} style={{ color: 'var(--ke-lime)', flexShrink: 0 }} /> : null}
      {value != null ? <span style={{ ...t, fontWeight: 700, fontSize: u(130), lineHeight: 0.9, letterSpacing: 'var(--tracking-deck-hero)', color: 'var(--ke-lime)', whiteSpace: 'nowrap' }}>{value}</span> : null}
      {title ? <span style={{ ...t, fontWeight: 600, fontSize: u(40), lineHeight: 1.05, color: titleInk }}>{title}</span> : null}
      {children ? <p style={{ ...body, opacity: value != null ? 0.75 : 0.7 }}>{children}</p> : null}
      {items.length ? (
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: u(20) }}>
          {items.map((it, i) => (
            <li key={i} style={{ display: 'flex', gap: u(16), alignItems: 'flex-start' }}>
              <span aria-hidden="true" style={{ width: u(10), height: u(10), borderRadius: '50%', background: 'var(--ke-lime)', flexShrink: 0, marginTop: u(6) }} />
              <span style={body}>{it}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
export default GlassPanel;
