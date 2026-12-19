import React from 'react';

/* Photo ground with the brand's treatments. `scrim` = 50% black (behind a logo),
   `scrim-soft` = 37% (thumbnails), `duotone` = #0C2350 in mix-blend-mode:color,
   `blur-scrim` = 8px blur + 50% black (logo on photo). `fade` adds the navy
   top fade used behind headlines on duotone photos. */
export function Photo({ src, treatment = 'none', blur = 0, fade = false, position = 'center', style, children, ...rest }) {
  const b = treatment === 'blur-scrim' ? 8 : blur;
  const layer = { position: 'absolute', inset: b ? -b * 2 : 0 };
  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--ke-oxford-blue)', ...style }} {...rest}>
      <div aria-hidden="true" style={{ ...layer, background: `url(${src}) ${position} / cover no-repeat`, filter: b ? `blur(${b}px)` : 'none' }} />
      {treatment === 'duotone' ? <div aria-hidden="true" style={{ ...layer, background: 'var(--photo-duotone-ink)', mixBlendMode: 'color' }} /> : null}
      {treatment === 'scrim' || treatment === 'blur-scrim' ? <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.5)' }} /> : null}
      {treatment === 'scrim-soft' ? <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.37)' }} /> : null}
      {fade ? <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'var(--photo-duotone-fade)' }} /> : null}
      {children ? <div style={{ position: 'relative', height: '100%' }}>{children}</div> : null}
    </div>
  );
}
export default Photo;
