import React from 'react';

/* Pill button. `primary` = lime ground, near-black SemiBold ink (the studio
   deck's department tag); `outline` = 2px inset border in currentColor (the
   handle pill); `dark` = oxford-blue ground, white ink. Hover shifts the
   ground one step, press darkens it; colour transitions only. */
const V = {
  primary: { bg: 'var(--ke-lime)', hover: 'var(--ke-lime-bright)', press: 'var(--ke-lime-deep)', ink: 'var(--ke-near-black)', ring: 'none' },
  outline: { bg: 'transparent', hover: 'rgba(12,35,80,.06)', press: 'rgba(12,35,80,.12)', ink: 'currentColor', ring: 'inset 0 0 0 2px currentColor' },
  dark: { bg: 'var(--ke-oxford-blue)', hover: 'var(--ke-navy-deep)', press: 'var(--ke-midnight)', ink: 'var(--ke-white)', ring: 'none' },
};
export function Button({ variant = 'primary', size = 18, href, children, style, ...rest }) {
  const v = V[variant];
  const [state, setState] = React.useState('rest');
  const Tag = href ? 'a' : 'button';
  return (
    <Tag href={href} onMouseEnter={() => setState('hover')} onMouseLeave={() => setState('rest')} onMouseDown={() => setState('press')} onMouseUp={() => setState('hover')}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: size * 0.5, boxSizing: 'border-box', minHeight: size * 2.67, padding: `${size * 0.44}px ${size * 0.89}px`, borderRadius: 999, border: 'none', cursor: 'pointer', textDecoration: 'none', background: state === 'press' ? v.press : state === 'hover' ? v.hover : v.bg, boxShadow: v.ring, color: v.ink, textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: size, lineHeight: 1, whiteSpace: 'nowrap', transition: 'background var(--dur-base) var(--ease-standard)', ...style }} {...rest}>{children}</Tag>
  );
}
export default Button;
