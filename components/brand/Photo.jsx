import React from 'react';

/* Photo ground with the brand's treatments. `scrim` = 50% black (behind a logo),
   `scrim-soft` = 37% (thumbnails), `duotone` = #0C2350 in mix-blend-mode:color,
   `blur-scrim` = 8px blur + 50% black (logo on photo). `fade` adds the navy
   top fade used behind headlines on duotone photos.
   `mono` = the English deck's light cobalt monotone: the photo in greyscale
   with #0C2350 in mix-blend-mode:color — whites stay white, shadows
   go navy, full tonal range (bands under a title, photo mosaics).
   `lime` = the same in lime (#D3FF33 in mix-blend-mode:color over greyscale):
   blacks stay black, light goes acid lime — paired with a lime text panel.
   `bw` = greyscale, slightly darkened — social posts and thumbnails.
   `fade` = true | 'navy' (2025-deck top fade) | 'black' (social: photo sinks
   into #0D0D0D at the bottom, behind the headline). */
export function Photo({ src, treatment = 'none', blur = 0, fade = false, position = 'center', style, children, ...rest }) {
  const b = treatment === 'blur-scrim' ? 8 : blur;
  const layer = { position: 'absolute', inset: b ? -b * 2 : 0 };
  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--ke-oxford-blue)', ...style }} {...rest}>
      <div aria-hidden="true" style={{ ...layer, background: `url("${src}") ${position} / cover no-repeat`, filter: [treatment === 'mono' || treatment === 'lime' ? 'grayscale(1)' : '', treatment === 'bw' ? 'grayscale(1) brightness(.82) contrast(1.08)' : '', b ? `blur(${b}px)` : ''].join(' ').trim() || 'none' }} />
      {treatment === 'mono' || treatment === 'lime' ? <div aria-hidden="true" style={{ ...layer, background: treatment === 'lime' ? 'var(--ke-lime)' : 'var(--ke-oxford-blue)', mixBlendMode: 'color' }} /> : null}
      {treatment === 'duotone' ? <div aria-hidden="true" style={{ ...layer, background: 'var(--photo-duotone-ink)', mixBlendMode: 'color' }} /> : null}
      {treatment === 'scrim' || treatment === 'blur-scrim' ? <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.5)' }} /> : null}
      {treatment === 'scrim-soft' ? <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.37)' }} /> : null}
      {fade ? <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: fade === 'black' ? 'linear-gradient(180deg, rgba(13,13,13,.55) 0%, rgba(13,13,13,0) 22%, rgba(13,13,13,0) 45%, #0D0D0D 92%)' : 'var(--photo-duotone-fade)' }} /> : null}
      {children ? <div style={{ position: 'relative', height: '100%' }}>{children}</div> : null}
    </div>
  );
}
export default Photo;
