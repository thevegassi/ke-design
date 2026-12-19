import React from 'react';
import { Logo } from '../brand/Logo.jsx';
import { HandlePill } from '../content/HandlePill.jsx';

/* Deck running header at 60px margins on a 1920×1080 slide: the 60px logo left;
   right, an optional uppercase section label + folio, then the outlined handle
   pill. The logo follows the approved pairs for the slide's ground. */
const GROUND = {
  dark: { ink: 'var(--ke-white)', word: 'var(--ke-white)', mark: 'var(--ke-lime)' },
  light: { ink: 'var(--ke-oxford-blue)', word: 'var(--ke-logo-ink)', mark: 'var(--ke-oxford-blue)' },
  indigo: { ink: 'var(--ke-white)', word: 'var(--ke-logo-ink)', mark: 'var(--ke-oxford-blue)' },
  photo: { ink: 'var(--ke-oxford-blue)', word: 'var(--ke-logo-ink)', mark: 'var(--ke-oxford-blue)', pill: 'var(--ke-white)' },
};
export function DeckHeader({ section, folio, handle = 'www.site.kz', ground = 'dark', style, ...rest }) {
  const g = GROUND[ground];
  const t = { textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', letterSpacing: 'var(--tracking-deck)', lineHeight: 1, fontSize: 24, color: g.ink };
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', ...style }} {...rest}>
      <Logo height={60} color={g.word} markColor={g.mark} />
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        {section ? <span style={{ ...t, fontWeight: 400, textTransform: 'uppercase', opacity: 0.6 }}>{section}</span> : null}
        {folio ? <span style={{ ...t, fontWeight: 600 }}>{folio}</span> : null}
        {handle ? <HandlePill color={g.ink} style={g.pill ? { background: g.pill } : undefined}>{handle}</HandlePill> : null}
      </div>
    </div>
  );
}
export default DeckHeader;
