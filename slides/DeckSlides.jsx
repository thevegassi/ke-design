const { Photo, DeckHeader, GlassRow } = window.KeyEntertainmentDesignSystem_27049e;

const DECK_PHOTO = '../assets/images/photo-placeholder.svg';
const DECK_PATTERNS = '../assets/patterns/';

/* 1920×1080 canvas, authored at true size and scaled for preview. */
function Canvas({ scale = 1, background = 'var(--ke-white)', children }) {
  return (
    <div style={{ width: 1920 * scale, height: 1080 * scale, overflow: 'hidden', flexShrink: 0 }}>
      <div style={{ width: 1920, height: 1080, transform: `scale(${scale})`, transformOrigin: 'top left', background, position: 'relative', overflow: 'hidden' }}>{children}</div>
    </div>
  );
}

/* ── Light, indigo and photo slides of the deck (dark slides: Slides.jsx) ── */

const deckTitleLight = { position: 'absolute', left: 60, top: 200, margin: 0, textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 80, lineHeight: 1, letterSpacing: 'var(--tracking-deck)', textTransform: 'uppercase' };
const deckBodyLight = { textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 40, lineHeight: 1.1, letterSpacing: 'var(--tracking-deck)', margin: 0 };

/* Mission: navy text half (lime title, glass rows for the audiences) + duotone
   photo half. */
function MissionSlide({ scale = 1 }) {
  return (
    <Canvas scale={scale} background="var(--surface-deck)">
      <Photo src={DECK_PHOTO} treatment="duotone" style={{ position: 'absolute', right: 0, top: 0, width: 960, height: 1080 }} />
      <img aria-hidden="true" src={DECK_PATTERNS + 'pattern-deck-tile-lime.svg'} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 2808, opacity: 0.12, mixBlendMode: 'overlay', clipPath: 'inset(0 1848px 0 0)' }} />
      <div style={{ position: 'absolute', left: 60, top: 60, width: 1800 }}><DeckHeader handle="@account" /></div>
      <h2 style={{ ...deckTitleLight, color: 'var(--ke-lime)', width: 840 }}>Наша миссия</h2>
      <p style={{ ...deckBodyLight, position: 'absolute', left: 60, top: 300, width: 840, color: 'var(--ke-white)' }}>Мы создаём не просто артистов —<br />мы создаём бренды.</p>
      <div style={{ position: 'absolute', left: 60, top: 520, width: 840, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <p style={{ ...deckBodyLight, fontSize: 32, color: 'var(--ke-white)', opacity: 0.75 }}>Key Entertainment открывает новые возможности для:</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <GlassRow caption="старт и быстрый рост">начинающих артистов</GlassRow>
          <GlassRow caption="масштабирование и новые рынки">состоявшихся артистов</GlassRow>
          <GlassRow caption="прозрачные и прогнозируемые вложения">инвесторов и партнёров</GlassRow>
        </div>
      </div>
    </Canvas>
  );
}

/* Who we are: title on white, then a full-width duotone band with a lime headline. */
function PhotoBandSlide({ scale = 1 }) {
  return (
    <Canvas scale={scale}>
      <Photo src={DECK_PHOTO} treatment="duotone" blur={7} fade style={{ position: 'absolute', left: 0, bottom: -20, width: 1920, height: 784 }}>
        <p style={{ ...deckBodyLight, position: 'absolute', left: 60, top: 78, fontWeight: 700, fontSize: 72, color: 'var(--ke-lime)' }}>Музыка — это только начало.<br />Сегодня карьера артиста = бизнес.</p>
        <div style={{ position: 'absolute', left: 60, top: 520, width: 1800, color: 'var(--ke-white)', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <p style={deckBodyLight}><b style={{ fontWeight: 800 }}>Key Entertainment</b> — управляющая компания для артистов.<br />Мы сопровождаем от первого релиза до рекламных контрактов и международных туров.</p>
          <p style={deckBodyLight}>Наша цель — повышать ценность и капитализацию бренда артиста.</p>
        </div>
      </Photo>
      <div style={{ position: 'absolute', left: 60, top: 60, width: 1800 }}><DeckHeader ground="light" handle="@account" /></div>
      <h2 style={{ ...deckTitleLight, color: 'var(--ke-oxford-blue)', width: 1800 }}>Кто мы и зачем мы нужны</h2>
    </Canvas>
  );
}

Object.assign(window, { Canvas, MissionSlide, PhotoBandSlide });
