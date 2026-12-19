import React from 'react';
import { Icon } from '../icons/Icon.jsx';

/* "Listen on every platform" end card: white 16px-radius card, a row of
   platform icons (64px, 13.3px gap) then a Regular grey kicker over an
   ExtraBold line, Nunito Sans. */
export function StreamingCard({ icons = ['TablerIconBrandSpotify', 'TablerIconBrandYoutube', 'TablerIconBrandVk', 'TablerIconBrandTiktok', 'TablerIconBrandTelegram'], kicker = 'Слушайте', title = 'На всех площадках', scale = 1, style, ...rest }) {
  const u = (n) => n * scale;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: u(26.667), padding: `${u(16)}px ${u(21.333)}px`, borderRadius: u(16), background: 'var(--ke-white)', ...style }} {...rest}>
      <div style={{ display: 'flex', gap: u(13.333), color: 'var(--ke-oxford-blue)' }}>
        {icons.map((n) => <Icon key={n} name={n} size={u(64)} />)}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: u(10.967), textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', lineHeight: 1.04, whiteSpace: 'nowrap' }}>
        <span style={{ fontWeight: 400, fontSize: u(21.935), color: 'var(--ke-grey-700)' }}>{kicker}</span>
        <span style={{ fontWeight: 800, fontSize: u(32.902), color: 'var(--ke-ink)' }}>{title}</span>
      </div>
    </div>
  );
}
export default StreamingCard;
