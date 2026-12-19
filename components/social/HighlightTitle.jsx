import React from 'react';

/* Thumbnail title on a full-bleed bar (YouTube thumbnails): a lime or white
   bar runs from the left edge to ~75% of the frame; inside, a Light first line
   and a Bold second line in near-black. A cut-out subject may overlap the
   bar's right end. */
export function HighlightTitle({ light, bold, bar = 'var(--ke-lime)', ink = 'var(--ke-near-black)', width = 980, size = 72, style, ...rest }) {
  return (
    <div style={{ background: bar, width, boxSizing: 'border-box', padding: `${size * 0.42}px ${size}px ${size * 0.42}px 72px`, display: 'flex', flexDirection: 'column', gap: size * 0.3, color: ink, ...style }} {...rest}>
      {light ? <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: size, lineHeight: 1 }}>{light}</span> : null}
      {bold ? <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: size, lineHeight: 1 }}>{bold}</span> : null}
    </div>
  );
}
export default HighlightTitle;
