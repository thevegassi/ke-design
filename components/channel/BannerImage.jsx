import React from 'react';
import { Logo } from '../brand/Logo.jsx';
import { TaglineLockup } from '../brand/TaglineLockup.jsx';

/* Channel art: oxford blue + Pattern 2, lime mark + the Kazakh tagline,
   centred in the mobile safe area; the platform's safe areas overlaid.
   Safe areas:
   2560×1440 canvas · 1546×423 mobile safe · 1855×423 tablet safe ·
   2560×423 desktop safe · 2560×1440 TV-only bleed. */
const AREAS = [
  { w: 2560, h: 1440, label: 'TV Only Area  2560 × 1440' },
  { w: 2560, h: 423, label: 'Max Desktop Safe Area  2560 × 423' },
  { w: 1855, h: 423, label: 'Tablet Safe Area  1855 × 423' },
  { w: 1546, h: 423, label: 'Mobile Safe Area  1546 × 423' },
];

const PATTERN = new URL('assets/patterns/pattern-2-navy.svg', document.currentScript ? document.currentScript.src.replace(/_ds_bundle\.js.*$/, '') : location.href).href;

export function BannerImage({ guides = true, scale = 1, style, ...rest }) {
  return (
    <div style={{ width: 2560 * scale, height: 1440 * scale, overflow: 'hidden', flexShrink: 0, ...style }} {...rest}>
      <div style={{ position: 'relative', width: 2560, height: 1440, overflow: 'hidden', background: 'var(--ke-oxford-blue)', transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: `url(${PATTERN}) 0 0 / 115.056px 57.528px repeat` }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 508.5, height: 423, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 80 }}>
          <Logo variant="mark" height={220} color="var(--ke-lime)" />
          <TaglineLockup layout="wide" size={84} />
        </div>
        {guides ? AREAS.map((a, i) => (
          <div key={i} aria-hidden="true" style={{ position: 'absolute', left: (2560 - a.w) / 2, top: (1440 - a.h) / 2, width: a.w, height: a.h, boxShadow: 'inset 0 0 0 4px rgba(211,255,51,.55)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', pointerEvents: 'none' }}>
            <span style={{ marginTop: 12, padding: '6px 16px', background: 'rgba(12,35,80,.75)', textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 28, color: 'var(--ke-lime)', whiteSpace: 'nowrap' }}>{a.label}</span>
          </div>
        )) : null}
      </div>
    </div>
  );
}
export default BannerImage;
