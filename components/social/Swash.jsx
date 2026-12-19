import React from 'react';

/* Hand-drawn lime underline from the backstage post: a single loose stroke
   under the last line of a headline, ending in a small loop. Width follows
   the line it underlines. */
export function Swash({ width = 640, color = 'var(--ke-lime)', strokeWidth = 4, style, ...rest }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 640 40" width={width} height={width / 16} preserveAspectRatio="none" style={{ overflow: 'visible', ...style }} {...rest}>
      <path d="M4 30 C 90 12, 230 6, 360 14 S 560 30, 610 18 C 628 13, 632 4, 620 6 C 608 8, 612 22, 636 20" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
export default Swash;
