const { Logo, TaglineLockup, ReleaseCover, StreamingCard, Icon, Photo, OutlineText, Sticker, VinylMockup, Tag, GlassRow } = window.KeyEntertainmentDesignSystem_27049e;

const P = '../../assets/patterns/';
const PHOTO = '../../assets/images/photo-placeholder.svg';

/* Artboard authored at true pixel size, scaled to the width it is shown at. */
function Board({ w, h, show = 640, background = 'var(--ke-white)', children, label }) {
  const s = show / w;
  return (
    <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: w * s }}>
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

/* Release covers (3000 × 3000), the two constructions in the file: a dark
   cinematic photo with a central object and chrome title lettering (mark
   top-centre), and a light misty landscape with a thin, widely tracked title
   (mark bottom-right). Lettering belongs to each release — these are stand-ins. */
function Covers({ show }) {
  const t = (extra) => ({ position: 'absolute', left: 0, right: 0, textAlign: 'center', textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', ...extra });
  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <Board w={3000} h={3000} show={show} background="var(--ke-near-black)" label="Release cover · 3000 × 3000 · dark cinematic photo, chrome lettering, mark top-centre">
        <ReleaseCover image={PHOTO} size={3000} mark="top">
          <div aria-hidden="true" style={{ position: 'absolute', left: 700, top: 700, width: 1600, height: 1600, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #5a5a5e, #1b1b1d 70%)', boxShadow: '0 0 260px rgba(255,255,255,.06)' }} />
          <div style={t({ top: 1300, fontWeight: 800, fontSize: 520, letterSpacing: '-0.02em', background: 'linear-gradient(180deg,#fff 20%,#9a9aa0 80%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' })}>title</div>
          <div style={t({ top: 2626, fontWeight: 400, fontSize: 74, letterSpacing: '0.2em', color: 'var(--ke-white)' })}>ARTIST</div>
        </ReleaseCover>
      </Board>
      <Board w={3000} h={3000} show={show} background="var(--ke-off-white)" label="Release cover · 3000 × 3000 · misty landscape, thin tracked title, mark bottom-right">
        <ReleaseCover image={PHOTO} size={3000} mark="corner" markColor="var(--ke-near-black)">
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #f2f3f5 0%, rgba(242,243,245,.85) 38%, rgba(242,243,245,.2) 70%, rgba(242,243,245,.75) 100%)' }} />
          <div style={t({ top: 470, fontWeight: 400, fontSize: 96, letterSpacing: '0.12em', color: '#7a7f88' })}>ARTIST</div>
          <div style={t({ top: 620, fontWeight: 200, fontSize: 330, letterSpacing: '0.06em', color: '#4a4f58' })}>TITLE</div>
          <div style={t({ top: 1030, fontWeight: 400, fontSize: 70, color: '#8a8f98' })}>feat. Artist</div>
        </ReleaseCover>
      </Board>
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

/* ── Posters with photography and the signature devices ── */

/* Concert poster 1088 × 1793: B&W live photo sinking into black, logo
   top-centre, Light kicker, lime artist name, TOUR solid + year outlined,
   date · city line. */
function ConcertPoster({ show }) {
  return (
    <Board w={1088} h={1793} show={show} background="var(--ke-near-black)" label="Concert poster · 1088 × 1793 · B&W into black, lime name, outlined year">
      <Photo src={PHOTO} treatment="bw" fade="black" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, display: 'flex', justifyContent: 'center' }}><Logo height={96} color="var(--ke-white)" markColor="var(--ke-lime)" /></div>
      <div style={{ position: 'absolute', left: 90, right: 60, bottom: 150, display: 'flex', flexDirection: 'column', gap: 54 }}>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 76, color: 'var(--ke-white)' }}>большой концерт</span>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 160, lineHeight: 1, textTransform: 'uppercase', color: 'var(--ke-lime)' }}>Artist</span>
        <div style={{ display: 'flex', gap: 56, alignItems: 'baseline' }}>
          <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 160, textTransform: 'uppercase', color: 'var(--ke-white)' }}>Tour</span>
          <OutlineText size={160} stroke={3.5} weight={500}>2026</OutlineText>
        </div>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 48, color: 'var(--ke-white)', opacity: 0.7 }}>21.09 · Алматы · площадка</span>
      </div>
    </Board>
  );
}

/* Release poster 1088 × 1793: navy-deep, Pattern 2 band, Light + Bold title,
   lime pill, vinyl mock-up at the foot. */
function ReleasePoster({ show }) {
  return (
    <Board w={1088} h={1793} show={show} background="var(--ke-navy-deep)" label="Release poster · 1088 × 1793 · Pattern 2 band, vinyl mock-up">
      <MaskPattern file="pattern-2.svg" color="rgba(255,255,255,.07)" style={{ left: 0, right: 0, top: 0, height: 760, WebkitMask: `url(${P}pattern-2.svg) 0 0 / 115.056px 57.528px repeat`, mask: `url(${P}pattern-2.svg) 0 0 / 115.056px 57.528px repeat` }} />
      <Logo height={96} color="var(--ke-white)" markColor="var(--ke-lime)" style={{ position: 'absolute', left: 90, top: 110 }} />
      <div style={{ position: 'absolute', left: 90, top: 380, display: 'flex', flexDirection: 'column', gap: 50, alignItems: 'flex-start' }}>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 120, color: 'var(--ke-white)' }}>Новый релиз</span>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 120, color: 'var(--ke-white)' }}>Artist — Title</span>
        <Tag style={{ marginTop: 20 }}>слушайте на всех площадках</Tag>
      </div>
      <VinylMockup size={560} style={{ position: 'absolute', left: 90, bottom: 150 }}>
        <ReleaseCover image={PHOTO} size={560} />
      </VinylMockup>
    </Board>
  );
}

/* Split banner 1920 × 768: a lime or navy text panel + a tinted photo half. */
function SplitBanner({ show, tone = 'lime' }) {
  const lime = tone === 'lime';
  return (
    <Board w={1920} h={768} show={show} background={lime ? 'var(--ke-lime)' : 'var(--surface-deck)'} label={`Split banner · 1920 × 768 · ${lime ? 'lime panel + lime-tinted photo' : 'navy panel + cobalt mono photo, lime trace'}`}>
      <Photo src={PHOTO} treatment={lime ? 'lime' : 'mono'} style={{ position: 'absolute', right: 0, top: 0, width: 960, height: 768 }} />
      {lime ? null : <svg aria-hidden="true" viewBox="0 0 960 768" style={{ position: 'absolute', right: 0, top: 0, width: 960, height: 768 }}><path d="M0 470 C 260 420, 640 420, 960 500" fill="none" stroke="var(--ke-lime)" strokeWidth="3" /></svg>}
      <Logo height={70} color={lime ? 'var(--ke-logo-ink)' : 'var(--ke-white)'} markColor={lime ? 'var(--ke-oxford-blue)' : 'var(--ke-lime)'} style={{ position: 'absolute', left: 80, top: 80 }} />
      <div style={{ position: 'absolute', left: 80, top: 230, width: 800, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: '-0.03em', textTransform: 'uppercase', color: lime ? 'var(--ke-oxford-blue)' : 'var(--ke-lime)' }}>{lime ? 'Booking: концерты под ключ' : 'Дистрибуция 0%'}</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {(lime ? ['подбор площадки и даты', 'полное сопровождение тура'] : ['все площадки мира', 'аналитика и роялти']).map((r) => <GlassRow key={r} ground={lime ? 'light' : 'dark'} variant={lime ? 'fill' : 'outline'} size={30} style={{ padding: 22 }}>{r}</GlassRow>)}
        </div>
      </div>
    </Board>
  );
}

/* Announcement poster A-format 1240 × 1754: white, Pattern 3 at 5%, bilingual
   title, sticker stack. */
function AnnouncementPoster({ show }) {
  return (
    <Board w={1240} h={1754} show={show} label="Announcement poster · A-format 1240 × 1754 · sticker stack">
      <MaskPattern file="pattern-3.svg" color="rgba(12,35,80,.05)" style={{ inset: 0, WebkitMask: `url(${P}pattern-3.svg) 0 0 / 1240px auto repeat`, mask: `url(${P}pattern-3.svg) 0 0 / 1240px auto repeat` }} />
      <Logo height={90} color="var(--ke-logo-ink)" markColor="var(--ke-oxford-blue)" style={{ position: 'absolute', left: 100, top: 100 }} />
      <div style={{ position: 'absolute', left: 100, top: 330, display: 'flex', flexDirection: 'column', gap: 44 }}>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 124, color: 'var(--ke-navy-deep)' }}>Habarlandyrý</span>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 124, color: 'var(--ke-near-black)' }}>Обращение</span>
      </div>
      <Sticker shape="burst" text="Jańarty" size={440} rotate={14} style={{ position: 'absolute', left: 720, top: 640 }} />
      <Sticker shape="pill" text={'Jańa\nmúmkindikter'} size={620} rotate={-3} style={{ position: 'absolute', left: 340, top: 960 }} />
      <Sticker shape="circle" text="Обновление" size={430} style={{ position: 'absolute', left: 60, top: 1080 }} />
      <Sticker shape="pill" text={'Новые\nвозможности'} background="var(--ke-blue-100)" ink="var(--ke-oxford-blue)" size={620} rotate={2} style={{ position: 'absolute', left: 230, top: 1290 }} />
    </Board>
  );
}

/* Premiere frame 1920 × 1080: B&W cinema photo, lime artist + white track. */
function PremiereFrame({ show }) {
  return (
    <Board w={1920} h={1080} show={show} background="var(--ke-near-black)" label="Premiere frame · 1920 × 1080 · B&W photo, lime artist, white track">
      <Photo src={PHOTO} treatment="bw" fade="black" style={{ position: 'absolute', inset: 0 }} />
      <Logo height={82.7} color="var(--ke-white)" markColor="var(--ke-lime)" style={{ position: 'absolute', left: 120, top: 100 }} />
      <div style={{ position: 'absolute', left: 120, bottom: 120, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 130, color: 'var(--ke-lime)' }}>Artist</span>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 130, color: 'var(--ke-white)' }}>Title</span>
      </div>
    </Board>
  );
}

Object.assign(window, { ConcertPoster, ReleasePoster, SplitBanner, AnnouncementPoster, PremiereFrame, Board, Pattern2, MaskPattern, VerticalPoster, WideBanner, TaglineSticker, Avatar, Covers, ReleaseFrame, EndCard, BusinessCardFront, BusinessCardBack, Badge, Letterhead });
