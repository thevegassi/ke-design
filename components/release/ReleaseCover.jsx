import React from 'react';
import { Logo } from '../brand/Logo.jsx';

/* Release cover (3000×3000 master). The artwork and its title lettering belong
   to the release; the label signs it with the compact mark only, at ~5% of the
   cover width — either centred near the top (10% down) or in the bottom-right
   corner (~5% inset). */
export function ReleaseCover({ image, size = 3000, mark = 'top', markColor = 'var(--ke-white)', radius = 0, children, style, ...rest }) {
  const m = size * 0.0493;
  const pos = mark === 'corner'
    ? { right: size * 0.047, bottom: size * 0.047 }
    : { left: '50%', top: size * 0.1025, transform: 'translateX(-50%)' };
  return (
    <div style={{ position: 'relative', width: size, height: size, overflow: 'hidden', borderRadius: radius, background: image ? `url(${image}) center / cover no-repeat` : 'var(--ke-near-black)', flexShrink: 0, ...style }} {...rest}>
      {children}
      {mark !== 'none' ? <Logo variant="mark" height={m} color={markColor} style={{ position: 'absolute', ...pos }} /> : null}
    </div>
  );
}
export default ReleaseCover;
