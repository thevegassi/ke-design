import React from 'react';

/* Outlined display type from the social posts: transparent fill, a stroke in
   white or lime ("2023" next to a solid "TOUR"; the KEY / КОНКУРС word walls).
   Nunito Sans; `stroke` is in px at the rendered size. */
export function OutlineText({ children, color = 'var(--ke-white)', stroke = 3, size = 120, weight = 600, fill = 'transparent', style, ...rest }) {
  return (
    <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: weight, fontSize: size, lineHeight: 1, color: fill, WebkitTextStroke: `${stroke}px ${color}`, paintOrder: 'stroke fill', whiteSpace: 'nowrap', ...style }} {...rest}>{children}</span>
  );
}
export default OutlineText;
