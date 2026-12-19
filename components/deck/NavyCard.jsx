import React from 'react';
import { Icon } from '../icons/Icon.jsx';

/* Navy card on a white ground (English deck "Who we are" slide): 30px radius,
   the deck gradient with the tiled-mark watermark at 12% and a soft lime glow,
   60px padding. Lime ExtraBold uppercase title (48px), white body (32px), an
   optional large lime Huge-icons glyph (240px) in the right or bottom-right
   corner. Cards sit 10px apart and may bleed off the slide edge. */
export function NavyCard({ title, children, icon, iconSize = 240, iconPlace = 'right', scale = 1, style, ...rest }) {
  const u = (n) => n * scale;
  const t = { textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', letterSpacing: 'var(--tracking-deck)', margin: 0 };
  const iconPos = iconPlace === 'bottom-right' ? { right: u(40), bottom: u(40) } : { right: u(54), top: '50%', transform: 'translateY(-50%)' };
  return (
    <div style={{ position: 'relative', overflow: 'hidden', borderRadius: u(30), background: 'var(--surface-deck)', padding: u(60), boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: u(30), color: 'var(--ke-white)', ...style }} {...rest}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: `url(${NavyCard.watermark}) 0 0 / ${u(2808)}px auto repeat`, opacity: 0.12, mixBlendMode: 'overlay', pointerEvents: 'none' }} />
      <div aria-hidden="true" style={{ position: 'absolute', right: '-20%', top: '-40%', width: '60%', aspectRatio: '1', borderRadius: '50%', background: 'var(--ke-lime)', filter: `blur(${u(200)}px)`, opacity: 0.18, pointerEvents: 'none' }} />
      {title ? <span style={{ ...t, position: 'relative', fontWeight: 800, fontSize: u(48), lineHeight: 1, textTransform: 'uppercase', color: 'var(--ke-lime)' }}>{title}</span> : null}
      {children ? <div style={{ ...t, position: 'relative', fontWeight: 400, fontSize: u(32), lineHeight: 1.1, maxWidth: icon ? `calc(100% - ${u(iconSize + 60)}px)` : undefined, textWrap: 'pretty' }}>{children}</div> : null}
      {icon ? <Icon name={icon} size={u(iconSize)} style={{ position: 'absolute', color: 'var(--ke-lime)', ...iconPos }} /> : null}
    </div>
  );
}
/* Watermark tile; override when the page is not served from the repo root's depth of two. */
NavyCard.watermark = new URL('assets/patterns/pattern-deck-tile-lime.svg', document.currentScript ? document.currentScript.src.replace(/_ds_bundle\.js.*$/, '') : location.href).href;
export default NavyCard;
