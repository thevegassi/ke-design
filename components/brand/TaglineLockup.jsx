import React from 'react';

/* The Kazakh tagline lockup — "құлақтан кіріп, бойды алар әсем ән мен тәтті key".
   IBM Plex Sans Regular, line-height 1.25, the closing "key" in SemiBold Italic
   lime. Four lines on posters and stickers, two lines on wide banners. */
const LINES = {
  stacked: ['құлақтан кіріп,', 'бойды алар', 'әсем ән мен', 'тәтті'],
  wide: ['құлақтан кіріп, бойды алар', 'әсем ән мен тәтті'],
};
export function TaglineLockup({ layout = 'stacked', size = 116.747, color = 'var(--ke-white)', accent = 'var(--ke-lime)', style, ...rest }) {
  const lines = LINES[layout];
  return (
    <p style={{ margin: 0, textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-tagline)', fontWeight: 400, fontSize: size, lineHeight: 1.25, color, whiteSpace: 'nowrap', ...style }} {...rest}>
      {lines.map((l, i) => (
        <React.Fragment key={i}>
          {l}
          {i < lines.length - 1 ? <br /> : null}
        </React.Fragment>
      ))}{' '}
      <span style={{ fontWeight: 600, fontStyle: 'italic', color: accent }}>key</span>
    </p>
  );
}
export default TaglineLockup;
