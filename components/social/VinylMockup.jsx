import React from 'react';

/* Release package mock-up from the "new releases" post: the square cover, an
   inner sleeve with the tracklist half pulled out, and a black vinyl with a
   lime label sliding out to the right. Pass the cover as children (usually a
   ReleaseCover). Width = the cover edge; the whole object is ~1.75× wide. */
export function VinylMockup({ size = 440, tracks = ['TRACK', 'TRACK', 'TRACK', 'TRACK', 'TRACK', 'TRACK'], label = 'var(--ke-lime)', children, style, ...rest }) {
  const u = size / 440;
  return (
    <div style={{ position: 'relative', width: size * 1.78, height: size, ...style }} {...rest}>
      <div aria-hidden="true" style={{ position: 'absolute', left: size * 0.78, top: -size * 0.01, width: size * 1.02, height: size * 1.02, borderRadius: '50%', background: 'repeating-radial-gradient(circle, #111 0 2px, #1c1c1c 2px 4px)', boxShadow: 'inset 0 0 0 1px #000' }}>
        <div style={{ position: 'absolute', inset: '33%', borderRadius: '50%', background: label }} />
        <div style={{ position: 'absolute', inset: '49%', borderRadius: '50%', background: '#111' }} />
      </div>
      <div style={{ position: 'absolute', left: size * 0.5, top: size * 0.02, width: size * 0.96, height: size * 0.96, background: 'var(--ke-off-white)', boxSizing: 'border-box', padding: 28 * u, display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 30 * u, color: 'var(--ke-near-black)' }}>TRACKLIST</span>
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 6 * u, alignItems: 'flex-end' }}>
          {tracks.map((t, i) => <span key={i} style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontSize: 18 * u, color: 'var(--ke-near-black)' }}>{String(i + 1).padStart(2, '0')} <b>{t}</b></span>)}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, top: 0, width: size, height: size, overflow: 'hidden', boxShadow: '12px 0 24px rgba(0,0,0,.18)' }}>{children}</div>
    </div>
  );
}
export default VinylMockup;
