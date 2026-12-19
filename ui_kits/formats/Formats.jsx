const { Logo, TaglineLockup, ReleaseCover, StreamingCard, Icon } = window.KeyEntertainmentDesignSystem_27049e;

const P = '../../assets/patterns/';
const PHOTO = '../../assets/images/photo-placeholder.svg';

/* Artboard authored at true pixel size, scaled to the width it is shown at. */
function Board({ w, h, show = 640, background = 'var(--ke-white)', children, label }) {
  const s = show / w;
  return (
    <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ width: w * s, height: h * s, overflow: 'hidden', flexShrink: 0, boxShadow: '0 0 0 1px rgba(12,35,80,.12)' }}>
        <div style={{ width: w, height: h, transform: `scale(${s})`, transformOrigin: 'top left', position: 'relative', overflow: 'hidden', background }}>{children}</div>
      </div>
      {label ? <figcaption style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontSize: 12, color: 'var(--text-muted)' }}>{label}</figcaption> : null}
    </figure>
  );
}

/* Pattern 2 field: the mark cut-out grid, 115.056 × 57.528 repeat. */
const Pattern2 = ({ file = 'pattern-2-navy.svg', style }) => (
  <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: `url(${P}${file}) 0 0 / 115.056px 57.528px repeat`, ...style }} />
);

/* Masked pattern so any token colour can paint it. */
const MaskPattern = ({ file, color, style }) => (
  <div aria-hidden="true" style={{ position: 'absolute', background: color, WebkitMask: `url(${P}${file}) center / contain no-repeat`, mask: `url(${P}${file}) center / contain no-repeat`, ...style }} />
);

/* 1088 × 1793 vertical brand poster (roll-up proportion 85 × 140). */
function VerticalPoster({ show }) {
  return (
    <Board w={1088} h={1793} show={show} background="var(--ke-oxford-blue)" label="Vertical poster · 1088 × 1793 · roll-up proportion">
      <Pattern2 />
      <Logo height={109.064} color="var(--ke-white)" markColor="var(--ke-lime)" style={{ position: 'absolute', left: 336.5, top: 179.6 }} />
      <TaglineLockup size={116.747} style={{ position: 'absolute', left: 136.6, top: 600 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1547.53, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, color: 'var(--ke-white)' }}>
        <Icon name="TablerIconBrandInstagram" size={65.907} style={{ color: 'var(--ke-lime)' }} />
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontSize: 48.484, lineHeight: 1.25 }}>account</span>
      </div>
    </Board>
  );
}

/* 1920 × 768 wide banner (community cover, site header strip, stage screen). */
function WideBanner({ show }) {
  return (
    <Board w={1920} h={768} show={show} background="var(--ke-oxford-blue)" label="Wide banner · 1920 × 768 · lime mark + two-line tagline, centred">
      <Pattern2 />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 73.67 }}>
        <Logo variant="mark" height={225.724} color="var(--ke-lime)" />
        <TaglineLockup layout="wide" size={88.538} />
      </div>
    </Board>
  );
}

/* 1000 × 1000 tagline sticker on the brand gradient. */
function TaglineSticker({ show }) {
  return (
    <Board w={1000} h={1000} show={show} background="var(--surface-sticker)" label="Sticker · 1000 × 1000 · lime → indigo → navy gradient">
      <TaglineLockup size={114.611} accent="var(--ke-white)" style={{ position: 'absolute', left: 90, top: 245 }} />
    </Board>
  );
}

/* 1080 × 1080 profile avatar: navy mark on white, centred at 45% of the edge. */
function Avatar({ show }) {
  return (
    <Board w={1080} h={1080} show={show} background="var(--ke-white)" label="Avatar · 1080 × 1080 · mark at 45% of the edge, centred">
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}><Logo variant="mark" height={486} color="var(--ke-oxford-blue)" /></div>
    </Board>
  );
}

function Covers({ show }) {
  const s = show / 3000;
  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      {[['top', 'mark centred, 10% from the top'], ['corner', 'mark bottom-right, 5% inset']].map(([m, l]) => (
        <Board key={m} w={3000} h={3000} show={show} background="var(--ke-near-black)" label={`Release cover · 3000 × 3000 · ${l}`}>
          <ReleaseCover image={PHOTO} size={3000} mark={m}>
            <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: 'var(--ke-white)', font: 'italic 600 420px Georgia, serif', opacity: 0.9 }}>title</div>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 2626, textAlign: 'center', color: 'var(--ke-white)', font: '400 74px var(--font-display)', letterSpacing: '0.2em' }}>ARTIST</div>
          </ReleaseCover>
        </Board>
      ))}
    </div>
  );
}

/* 1920 × 1080 release frame: cover (600, r60) left, horizontal logo right, Pattern 3 behind. */
function ReleaseFrame({ show }) {
  return (
    <Board w={1920} h={1080} show={show} background="var(--ke-white)" label="Release video frame · 1920 × 1080 · cover + logo, Pattern 3 in off-white">
      <MaskPattern file="pattern-3.svg" color="var(--ke-off-white)" style={{ left: -393, top: 151.5, width: 1234.583, height: 777.028 }} />
      <ReleaseCover image={PHOTO} size={600} radius={60} style={{ position: 'absolute', left: 130, top: 240 }} />
      <Logo height={82.718} color="var(--ke-logo-ink)" markColor="var(--ke-oxford-blue)" style={{ position: 'absolute', left: 914, top: 336 }} />
    </Board>
  );
}

/* 1920 × 1080 end card: streaming card centred on white. */
function EndCard({ show }) {
  return (
    <Board w={1920} h={1080} show={show} background="var(--ke-white)" label="Video end card · 1920 × 1080 · listen-everywhere card, centred">
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}><StreamingCard /></div>
    </Board>
  );
}

/* ── Print (brandbook pp.20–21), authored at 12 px/mm except A4 ── */
const printText = { textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', color: 'var(--ke-oxford-blue)' };
const IconLine = ({ icon, children, size = 30 }) => (
  <div style={{ display: 'flex', gap: size * 0.5, alignItems: 'center', ...printText, fontSize: size }}><Icon name={icon} size={size * 1.15} style={{ flexShrink: 0 }} />{children}</div>
);

/* Business card 50 × 90 mm, front: Pattern 2 field, handle top, navy mark centred, e-mail bottom. */
function BusinessCardFront({ show }) {
  return (
    <Board w={600} h={1080} show={show} label="Business card 50 × 90 mm · front">
      <Pattern2 file="pattern-2-navy.svg" style={{ backgroundSize: '57.528px 28.764px', opacity: 0.07 }} />
      <div style={{ position: 'absolute', top: 96, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}><IconLine icon="TablerIconBrandInstagram">account</IconLine></div>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}><Logo variant="mark" height={210} color="var(--ke-oxford-blue)" /></div>
      <div style={{ position: 'absolute', bottom: 96, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}><IconLine icon="TablerIconMail">name@company.com</IconLine></div>
    </Board>
  );
}

/* Business card, back: horizontal logo top, name + role centred, phone and e-mail below. */
function BusinessCardBack({ show, name = 'Имя', role = 'CEO', phone = '+7 000 000 00 00', email = 'name@company.com' }) {
  return (
    <Board w={600} h={1080} show={show} label="Business card 50 × 90 mm · back">
      <div style={{ position: 'absolute', top: 84, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}><Logo height={60} color="var(--ke-logo-ink)" markColor="var(--ke-oxford-blue)" /></div>
      <div style={{ position: 'absolute', top: 400, left: 0, right: 0, textAlign: 'center', ...printText, color: 'var(--ke-near-black)' }}>
        <div style={{ fontSize: 84, lineHeight: 1 }}>{name}</div>
        <div style={{ fontSize: 32, marginTop: 12, color: 'var(--ke-grey-700)' }}>{role}</div>
      </div>
      <div style={{ position: 'absolute', left: 144, top: 780, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <IconLine icon="TablerIconPhoneCall" size={28}>{phone}</IconLine>
        <IconLine icon="TablerIconMail" size={28}>{email}</IconLine>
      </div>
    </Board>
  );
}

/* Badge 86 × 54 mm: Pattern 3 in the top-right, logo top-left, name Bold, role Regular grey. */
function Badge({ show, name = 'Имя\nФамилия', role = 'CEO “Key Entertainment”' }) {
  return (
    <Board w={1032} h={648} show={show} label="Badge 86 × 54 mm">
      <MaskPattern file="pattern-3.svg" color="rgba(12,35,80,.07)" style={{ right: -120, top: -40, width: 640, height: 254, transform: 'rotate(0deg)' }} />
      <div style={{ position: 'absolute', left: 72, top: 150, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <Logo height={66} color="var(--ke-logo-ink)" markColor="var(--ke-oxford-blue)" />
        <div style={{ ...printText, color: 'var(--ke-near-black)', fontWeight: 700, fontSize: 96, lineHeight: 1, whiteSpace: 'pre-line' }}>{name}</div>
        <div style={{ ...printText, color: 'var(--ke-grey-600)', opacity: 0.6, fontSize: 44, lineHeight: 1 }}>{role}</div>
      </div>
    </Board>
  );
}

/* Letterhead A4 (1240 × 1754 at 150 dpi): logo + requisites, hairline, centred title, body, date + signature, Pattern 2 band. */
function Letterhead({ show }) {
  const small = { ...printText, fontSize: 15, lineHeight: 1.45, color: 'var(--ke-grey-700)' };
  return (
    <Board w={1240} h={1754} show={show} label="Letterhead A4 · 210 × 297 mm">
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 210, background: 'url(../../assets/patterns/pattern-2-navy.svg) 0 0 / 57.528px 28.764px repeat', opacity: 0.07 }} />
      <div style={{ position: 'absolute', left: 118, right: 118, top: 110, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Logo height={64} color="var(--ke-logo-ink)" markColor="var(--ke-oxford-blue)" />
        <div style={{ ...small, textAlign: 'right' }}>Реквизиты компании<br />Адрес<br />name@company.com<br />www.site.kz</div>
      </div>
      <div style={{ position: 'absolute', left: 118, right: 118, top: 214, height: 1, background: 'rgba(12,35,80,.15)' }} />
      <div style={{ position: 'absolute', left: 118, right: 118, top: 300, ...printText, color: 'var(--ke-near-black)' }}>
        <div style={{ fontSize: 30, textAlign: 'center', marginBottom: 56 }}>Шаблон документа</div>
        {[0, 1, 2, 3].map((i) => <p key={i} style={{ fontSize: 19, lineHeight: 1.55, margin: '0 0 24px' }}>Текст документа набирается Nunito Sans Regular 11 pt с интерлиньяжем 1,55, выравнивание по левому краю. Абзацы разделяются отбивкой, без красной строки. Нумерованные пункты — «1.1.», «2.1.»; подпись и дата — внизу страницы.</p>)}
      </div>
      <div style={{ position: 'absolute', left: 118, right: 118, top: 1420, display: 'flex', justifyContent: 'space-between', ...printText, fontSize: 17, color: 'var(--ke-near-black)' }}>
        <span>18.09.2023</span><span>Директор Фамилия И.</span>
      </div>
    </Board>
  );
}

Object.assign(window, { Board, Pattern2, MaskPattern, VerticalPoster, WideBanner, TaglineSticker, Avatar, Covers, ReleaseFrame, EndCard, BusinessCardFront, BusinessCardBack, Badge, Letterhead });
