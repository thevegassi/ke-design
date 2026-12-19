import React from 'react';
import { Logo } from '../brand/Logo.jsx';
import { Photo } from '../brand/Photo.jsx';
import { HighlightTitle } from './HighlightTitle.jsx';

/* YouTube thumbnail (1280×720): B&W photo with a 35% darken, lime/white logo
   top-left at the 72px margin, optional heavy-stroked content label top-right,
   and the title on a full-bleed lime bar (Light kicker + Bold line). */
export function MediaFrame({ image, title, kicker, tag, width = 1280, height = 720, bar = 'var(--ke-lime)', style, children, ...rest }) {
  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden', background: 'var(--ke-near-black)', ...style }} {...rest}>
      {image ? <Photo src={image} treatment="bw" style={{ position: 'absolute', inset: 0 }} /> : null}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(13,13,13,.35)' }} />
      <div style={{ position: 'absolute', left: 72, top: 72 }}><Logo height={72} color="var(--ke-white)" markColor="var(--ke-lime)" /></div>
      {tag ? <span style={{ position: 'absolute', right: 72, top: 92, textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 44, color: 'var(--ke-white)', WebkitTextStroke: '6px var(--ke-near-black)', paintOrder: 'stroke fill' }}>{tag}</span> : null}
      {title ? <HighlightTitle light={kicker} bold={title} bar={bar} width={Math.round(width * 0.78)} size={76} style={{ position: 'absolute', left: 0, bottom: 64 }} /> : null}
      {children}
    </div>
  );
}
export default MediaFrame;
