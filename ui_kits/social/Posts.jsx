const { Logo, Photo, Tag, OutlineText, Ticker, Sticker, Swash, VinylMockup, HighlightTitle, ReleaseCover } = window.KeyEntertainmentDesignSystem_27049e;

/* Instagram posts, stories and YouTube thumbnails rebuilt from the brand
   file's social pages. Every artwork is authored at true size (1080×1080,
   1080×1920, 1280×720) and scaled for preview. Photos and cut-outs are
   placeholders: swap in the label's own photography (cut-outs = PNG with the
   background removed). */
const SOC_IMG = '../../assets/images/photo-placeholder.svg';
const SOC_CUT = '../../assets/images/cutout-placeholder.svg';
const SOC_PAT = '../../assets/patterns/';

function Art({ w = 1080, h = 1080, bg = 'var(--ke-white)', scale = 1, children }) {
  return (
    <div style={{ width: w * scale, height: h * scale, flexShrink: 0, overflow: 'hidden' }}>
      <div style={{ position: 'relative', width: w, height: h, background: bg, overflow: 'hidden', transform: `scale(${scale})`, transformOrigin: 'top left' }}>{children}</div>
    </div>
  );
}
/* A pattern SVG used as a mask, so it can take any colour. */
function SocMask({ file, color, size, style }) {
  const m = `url(${SOC_PAT}${file}) left top / ${size || 'auto'} repeat`;
  return <div aria-hidden="true" style={{ position: 'absolute', background: color, WebkitMask: m, mask: m, ...style }} />;
}
const sT = (size, weight = 400, color = 'var(--ke-white)', extra) => ({ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontSize: size, fontWeight: weight, lineHeight: 1.05, color, margin: 0, ...extra });
const LogoAt = ({ ground = 'white', top = 65, left = 65 }) => {
  const pair = { white: ['var(--ke-logo-ink)', 'var(--ke-oxford-blue)'], dark: ['var(--ke-white)', 'var(--ke-lime)'], photo: ['var(--ke-white)', 'var(--ke-white)'] }[ground];
  return <div style={{ position: 'absolute', left, top }}><Logo height={82.7} color={pair[0]} markColor={pair[1]} /></div>;
};
const Cutout = ({ style }) => <img src={SOC_CUT} alt="" style={{ position: 'absolute', objectFit: 'contain', objectPosition: 'bottom', ...style }} />;

/* 1 · Challenge — white, faint chevrons, cut-out rising from the bottom edge. */
function PostChallenge({ scale }) {
  return (
    <Art scale={scale}>
      <SocMask file="pattern-4.svg" color="rgba(12,35,80,.045)" size="1080px auto" style={{ left: 0, right: 0, top: 560, bottom: 0 }} />
      <LogoAt />
      <div style={{ position: 'absolute', left: 65, top: 225, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <p style={sT(112, 400, 'var(--ke-navy-deep)', { whiteSpace: 'pre-line' })}>{'Музыкальный\nЧеллендж'}</p>
        <p style={sT(44, 400, 'var(--ke-near-black)')}>напиши ремикс на песню <b style={{ fontWeight: 700 }}>Puerto-Rico</b></p>
      </div>
      <Cutout style={{ left: 260, bottom: 0, width: 560, height: 520 }} />
    </Art>
  );
}
/* 2 · Photo report — B&W photo sinking into black, mark top-centre, giant word. */
function PostReport({ scale }) {
  return (
    <Art scale={scale} bg="var(--ke-near-black)">
      <Photo src={SOC_IMG} treatment="bw" fade="black" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 65, display: 'flex', justifyContent: 'center' }}><Logo variant="mark" height={90} color="var(--ke-white)" /></div>
      <div style={{ position: 'absolute', left: 65, right: 40, bottom: 70, display: 'flex', flexDirection: 'column', gap: 44 }}>
        <p style={sT(52)}>концерт Coolness Idea</p>
        <p style={sT(150, 500, 'var(--ke-white)', { textTransform: 'uppercase', letterSpacing: '-0.02em' })}>Фотоотчёт</p>
      </div>
    </Art>
  );
}
/* 3 · Industry news — white, chevrons, lime "swipe" pill, object mock-up. */
function PostNews({ scale }) {
  return (
    <Art scale={scale}>
      <SocMask file="pattern-4.svg" color="rgba(12,35,80,.045)" size="1080px auto" style={{ left: 0, right: 0, top: 560, bottom: 0 }} />
      <LogoAt />
      <div style={{ position: 'absolute', left: 65, top: 225, display: 'flex', flexDirection: 'column', gap: 36, alignItems: 'flex-start' }}>
        <p style={sT(104, 400, 'var(--ke-navy-deep)')}>Новости индустрии</p>
        <p style={sT(104, 300, 'var(--ke-near-black)')}>Сентябрь 2025</p>
        <Tag style={{ marginTop: 20 }}>листайте карусель →</Tag>
      </div>
      <div style={{ position: 'absolute', left: 380, top: 560, width: 520, height: 380, transform: 'rotate(-8deg) skewX(6deg)', boxShadow: 'var(--shadow-device)', background: 'var(--ke-white)', padding: 22, boxSizing: 'border-box' }}>
        <p style={sT(34, 800, 'var(--ke-near-black)', { fontStyle: 'italic', marginBottom: 16 })}>The Key Telegraph</p>
        <Photo src={SOC_IMG} treatment="none" style={{ width: '100%', height: 280 }} />
      </div>
    </Art>
  );
}
/* 4 · Success story — B&W portrait, light kicker, giant lime name. */
function PostStory({ scale }) {
  return (
    <Art scale={scale} bg="var(--ke-near-black)">
      <Photo src={SOC_IMG} treatment="bw" fade="black" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', left: 65, top: 65 }}><Logo variant="mark" height={82.7} color="var(--ke-white)" /></div>
      <div style={{ position: 'absolute', left: 65, right: 40, bottom: 70, display: 'flex', flexDirection: 'column', gap: 44 }}>
        <p style={sT(76, 300)}>история успеха</p>
        <p style={sT(150, 600, 'var(--ke-lime)', { textTransform: 'uppercase' })}>Qarakesek</p>
      </div>
    </Art>
  );
}
/* 5 · Contest — navy-deep, outlined word wall behind a product cut-out. */
function PostContest({ scale }) {
  return (
    <Art scale={scale} bg="var(--ke-navy-deep)">
      <div aria-hidden="true" style={{ position: 'absolute', left: -20, top: 120, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {[0, 1, 2, 3, 4].map((r) => <OutlineText key={r} size={230} stroke={2} color="rgba(255,255,255,.14)" weight={400}>{'КОНКУРС'}</OutlineText>)}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 65, display: 'flex', justifyContent: 'center' }}><Logo height={82.7} color="var(--ke-white)" markColor="var(--ke-lime)" /></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30 }}>
        <p style={sT(104, 300)}>Выиграй</p>
        <p style={sT(104, 700)}>фирменный мерч</p>
      </div>
      <Cutout style={{ left: 290, bottom: -20, width: 500, height: 560 }} />
    </Art>
  );
}
/* 6 · Tour — B&W live photo, lime name, TOUR solid + year outlined. */
function PostTour({ scale }) {
  return (
    <Art scale={scale} bg="var(--ke-near-black)">
      <Photo src={SOC_IMG} treatment="bw" fade="black" style={{ position: 'absolute', inset: 0 }} />
      <LogoAt ground="photo" />
      <div style={{ position: 'absolute', left: 65, right: 40, bottom: 70, display: 'flex', flexDirection: 'column', gap: 36 }}>
        <p style={sT(150, 600, 'var(--ke-lime)', { textTransform: 'uppercase' })}>Qarakesek</p>
        <div style={{ display: 'flex', gap: 60, alignItems: 'baseline' }}>
          <p style={sT(150, 700, 'var(--ke-white)', { textTransform: 'uppercase' })}>Tour</p>
          <OutlineText size={150} stroke={3} weight={500}>2025</OutlineText>
        </div>
      </div>
    </Art>
  );
}
/* 7 · Interview — navy-deep + Pattern 2 field, photo band, cut-out breaking out of it. */
function PostInterview({ scale }) {
  return (
    <Art scale={scale} bg="var(--ke-navy-deep)">
      <SocMask file="pattern-2.svg" color="rgba(255,255,255,.07)" size="115.056px 57.528px" style={{ left: 0, right: 0, top: 460, height: 260 }} />
      <Photo src={SOC_IMG} treatment="none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 340 }} />
      <Cutout style={{ right: 20, bottom: 0, width: 560, height: 980 }} />
      <LogoAt ground="dark" />
      <div style={{ position: 'absolute', left: 65, top: 225, display: 'flex', flexDirection: 'column', gap: 34 }}>
        <p style={sT(104, 300)}>Интервью</p>
        <p style={sT(104, 700)}>Kalifarniya</p>
      </div>
    </Art>
  );
}
/* 8 · Backstage — B&W studio, Light + Bold headline, lime swash, ticker at the foot. */
function PostBackstage({ scale }) {
  return (
    <Art scale={scale} bg="var(--ke-near-black)">
      <Photo src={SOC_IMG} treatment="bw" style={{ position: 'absolute', inset: 0 }} />
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(13,13,13,.9) 0%, rgba(13,13,13,.35) 45%, rgba(13,13,13,.2) 100%)' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 65, display: 'flex', justifyContent: 'center' }}><Logo height={82.7} color="var(--ke-white)" markColor="var(--ke-lime)" /></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32 }}>
        <p style={sT(96, 300)}>Как записывался трек</p>
        <p style={sT(96, 700)}>Puerto-Rico?</p>
        <Swash width={640} style={{ marginTop: 6 }} />
      </div>
      <Ticker word="backstage" size={68} style={{ position: 'absolute', left: -60, right: 0, bottom: 48 }} />
    </Art>
  );
}
/* 9 · New releases — navy-deep, Pattern 2 band, release mock-up. */
function PostReleases({ scale }) {
  return (
    <Art scale={scale} bg="var(--ke-navy-deep)">
      <SocMask file="pattern-2.svg" color="rgba(255,255,255,.07)" size="115.056px 57.528px" style={{ left: 0, right: 0, top: 0, height: 440 }} />
      <div aria-hidden="true" style={{ position: 'absolute', left: 120, right: 0, top: 440, bottom: 0, background: 'var(--ke-oxford-blue)', opacity: 0.35 }} />
      <LogoAt ground="dark" />
      <div style={{ position: 'absolute', left: 65, top: 225, display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'flex-start' }}>
        <p style={sT(104, 400)}>Новые релизы</p>
        <p style={sT(104, 300)}>этого месяца</p>
        <Tag style={{ marginTop: 14 }}>листайте карусель →</Tag>
      </div>
      <VinylMockup size={440} style={{ position: 'absolute', left: 65, bottom: 0 }}>
        <div style={{ width: 440, height: 440, background: 'var(--ke-lime)', position: 'relative', overflow: 'hidden' }}>
          <SocMask file="pattern-3.svg" color="var(--ke-lime-deep)" size="900px auto" style={{ inset: 0, opacity: 0.6 }} />
        </div>
      </VinylMockup>
    </Art>
  );
}

/* Stories 1080×1920 — snippet: photo sinking into black, lime pill or ticker, lime name + white track. */
function StorySnippet({ scale, ticker = false, color = false }) {
  return (
    <Art w={1080} h={1920} scale={scale} bg="var(--ke-near-black)">
      <Photo src={SOC_IMG} treatment={color ? 'none' : 'bw'} fade="black" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', left: 65, top: 485 }}><Logo height={82.7} color="var(--ke-white)" markColor="var(--ke-lime)" /></div>
      {ticker ? <Ticker word="snippet" size={60} style={{ position: 'absolute', left: -30, right: 0, top: 1020 }} /> : null}
      <div style={{ position: 'absolute', left: 65, right: 40, top: ticker ? 1150 : 1040, display: 'flex', flexDirection: 'column', gap: 44, alignItems: 'flex-start' }}>
        {ticker ? null : <Tag>snippet</Tag>}
        <p style={sT(150, 700, 'var(--ke-lime)', { textTransform: 'uppercase' })}>AyaFunk</p>
        <p style={sT(150, 500, 'var(--ke-white)', { textTransform: 'uppercase' })}>Enbek</p>
      </div>
    </Art>
  );
}
/* Announcement — white, sticker stack, bilingual title. */
function StoryAnnouncement({ scale }) {
  return (
    <Art w={1080} h={1080} scale={scale}>
      <SocMask file="pattern-3.svg" color="rgba(12,35,80,.05)" size="1080px auto" style={{ inset: 0 }} />
      <LogoAt />
      <div style={{ position: 'absolute', left: 65, top: 225, display: 'flex', flexDirection: 'column', gap: 30 }}>
        <p style={sT(96, 600, 'var(--ke-navy-deep)')}>Habarlandyrý</p>
        <p style={sT(96, 300, 'var(--ke-near-black)')}>Обращение</p>
      </div>
      <Sticker shape="burst" text="Jańarty" size={330} rotate={14} style={{ position: 'absolute', left: 640, top: 380 }} />
      <Sticker shape="pill" text={'Jańa\nmúmkindikter'} size={460} rotate={-3} style={{ position: 'absolute', left: 360, top: 600 }} />
      <Sticker shape="circle" text="Обновление" size={330} style={{ position: 'absolute', left: 30, top: 680 }} />
      <Sticker shape="pill" text={'Новые\nвозможности'} background="var(--ke-blue-100)" ink="var(--ke-oxford-blue)" size={460} rotate={2} style={{ position: 'absolute', left: 200, top: 830 }} />
    </Art>
  );
}

/* Thumbnails 1280×720 — title on a full-bleed bar. */
function ThumbBackstage({ scale }) {
  return (
    <Art w={1280} h={720} scale={scale} bg="var(--ke-near-black)">
      <Photo src={SOC_IMG} treatment="bw" style={{ position: 'absolute', inset: 0 }} />
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(13,13,13,.35)' }} />
      <div style={{ position: 'absolute', left: 72, top: 72 }}><Logo height={72} color="var(--ke-white)" markColor="var(--ke-lime)" /></div>
      <p style={sT(44, 900, 'var(--ke-white)', { position: 'absolute', right: 72, top: 92, WebkitTextStroke: '6px var(--ke-near-black)', paintOrder: 'stroke fill' })}>backstage</p>
      <HighlightTitle light="Как записывался трек" bold="Puerto-Rico?" width={1000} size={76} style={{ position: 'absolute', left: 0, bottom: 64 }} />
    </Art>
  );
}
function ThumbInterview({ scale }) {
  return (
    <Art w={1280} h={720} scale={scale} bg="var(--ke-navy-deep)">
      <SocMask file="pattern-2.svg" color="rgba(255,255,255,.07)" size="115.056px 57.528px" style={{ left: 0, right: 0, top: 240, height: 220 }} />
      <div style={{ position: 'absolute', left: 72, top: 72 }}><Logo height={72} color="var(--ke-white)" markColor="var(--ke-lime)" /></div>
      <HighlightTitle bar="var(--ke-white)" light="Интервью" bold="Kalifarniya" width={900} size={76} style={{ position: 'absolute', left: 0, bottom: 64 }} />
      <Cutout style={{ right: 40, bottom: 0, width: 520, height: 700 }} />
    </Art>
  );
}

const SOCIAL_POSTS = [
  { name: 'Challenge', note: 'White · chevrons · cut-out from the bottom edge', C: PostChallenge },
  { name: 'Photo report', note: 'B&W photo into black · mark top-centre · giant word', C: PostReport },
  { name: 'Industry news', note: 'White · chevrons · lime swipe pill · object mock-up', C: PostNews },
  { name: 'Success story', note: 'B&W portrait · light kicker · lime name', C: PostStory },
  { name: 'Contest', note: 'Navy-deep · outlined word wall · product cut-out', C: PostContest },
  { name: 'Tour', note: 'B&W live · lime name · TOUR solid + year outlined', C: PostTour },
  { name: 'Interview', note: 'Navy-deep · Pattern 2 · cut-out breaking out of a photo band', C: PostInterview },
  { name: 'Backstage', note: 'B&W studio · Light + Bold · lime swash · ticker', C: PostBackstage },
  { name: 'New releases', note: 'Navy-deep · Pattern 2 band · vinyl mock-up', C: PostReleases },
];
const SOCIAL_STORIES = [
  { name: 'Snippet', C: (p) => <StorySnippet {...p} /> },
  { name: 'Snippet · ticker', C: (p) => <StorySnippet {...p} ticker color /> },
];

Object.assign(window, { SOCIAL_POSTS, SOCIAL_STORIES, StoryAnnouncement, ThumbBackstage, ThumbInterview, PostChallenge, PostReport, PostNews, PostStory, PostContest, PostTour, PostInterview, PostBackstage, PostReleases, StorySnippet });
