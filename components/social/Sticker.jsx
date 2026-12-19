import React, { useId } from 'react';

/* Sticker set from the announcement carousel. `burst`: a lime 24-point seal
   with text running round its edge; `circle`: an oxford-blue disc with the same
   circular text; `pill`: a rounded plate (near-black with lime type, or white
   with navy) set at a slight angle. Stack two or three, overlapping, on a white
   post — never more than one stack per artwork. */
export function Sticker({ shape = 'burst', text = 'JAŃA', label, size = 320, rotate = 0, background, ink, style, ...rest }) {
  const id = useId().replace(/:/g, '');
  if (shape === 'pill') {
    return (
      <span style={{ display: 'inline-flex', flexDirection: 'column', padding: `${size * 0.09}px ${size * 0.14}px`, borderRadius: size * 0.08, background: background || 'var(--ke-near-black)', color: ink || 'var(--ke-lime)', transform: `rotate(${rotate}deg)`, textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: size * 0.16, lineHeight: 1.05, textTransform: 'uppercase', whiteSpace: 'pre-line', ...style }} {...rest}>{text}</span>
    );
  }
  const burst = shape === 'burst';
  const pts = [];
  for (let i = 0; i < 48; i++) {
    const a = (Math.PI * 2 * i) / 48;
    const r = i % 2 ? 0.43 : 0.5;
    pts.push(`${50 + r * 100 * Math.cos(a)},${50 + r * 100 * Math.sin(a)}`);
  }
  const bg = background || (burst ? 'var(--ke-lime)' : 'var(--ke-oxford-blue)');
  const fg = ink || (burst ? 'var(--ke-oxford-blue)' : 'var(--ke-white)');
  const ring = (text + ' · ').repeat(4);
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ transform: `rotate(${rotate}deg)`, overflow: 'visible', ...style }} {...rest}>
      <defs><path id={id} d="M50,50 m-33,0 a33,33 0 1,1 66,0 a33,33 0 1,1 -66,0" /></defs>
      {burst ? <polygon points={pts.join(' ')} fill={bg} /> : <circle cx="50" cy="50" r="48" fill={bg} />}
      <text fill={fg} style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 9.5, letterSpacing: 1.2, textTransform: 'uppercase' }}>
        <textPath href={`#${id}`} startOffset="0">{ring}</textPath>
      </text>
      {label ? <text x="50" y="54" textAnchor="middle" fill={fg} style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 12 }}>{label}</text> : null}
    </svg>
  );
}
export default Sticker;
