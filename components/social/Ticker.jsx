import React from 'react';

/* Repeated-word ticker from the posts and stories ("backstage backstage …",
   "snippet snippet …"): one word in Nunito Sans Black, lime fill with a dark
   stroke so it reads on any photo, repeated across the full width and cropped
   at both edges. Lay it along the bottom edge or across the photo. */
export function Ticker({ word = 'backstage', size = 64, fill = 'var(--ke-lime)', stroke = 'var(--ke-near-black)', strokeWidth, gap = 0.6, count = 8, style, ...rest }) {
  const sw = strokeWidth ?? Math.max(2, size * 0.09);
  return (
    <div aria-hidden="true" style={{ display: 'flex', gap: size * gap, whiteSpace: 'nowrap', overflow: 'hidden', ...style }} {...rest}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: '-0.02em', color: fill, WebkitTextStroke: `${sw}px ${stroke}`, paintOrder: 'stroke fill', flexShrink: 0 }}>{word}</span>
      ))}
    </div>
  );
}
export default Ticker;
