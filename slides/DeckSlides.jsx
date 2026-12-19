const { Photo, DeckHeader, ListChip, StatTile, PackageCard, Icon } = window.KeyEntertainmentDesignSystem_27049e;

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

const deckTitleLight = { position: 'absolute', left: 60, top: 200, margin: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 80, lineHeight: 1, letterSpacing: 'var(--tracking-deck)', textTransform: 'uppercase' };
const deckBodyLight = { fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 40, lineHeight: 1.1, letterSpacing: 'var(--tracking-deck)', margin: 0 };

/* Mission: text half + duotone photo half, audience chips on the blue ramp. */
function MissionSlide({ scale = 1 }) {
  return (
    <Canvas scale={scale}>
      <Photo src={DECK_PHOTO} treatment="duotone" style={{ position: 'absolute', right: 0, top: 0, width: 960, height: 1080 }} />
      <div style={{ position: 'absolute', left: 60, top: 60, width: 1800 }}><DeckHeader ground="photo" handle="@keyentertainment.kz" /></div>
      <h2 style={{ ...deckTitleLight, color: 'var(--ke-oxford-blue)', width: 840 }}>Наша миссия</h2>
      <p style={{ ...deckBodyLight, position: 'absolute', left: 60, top: 300, width: 840, color: 'var(--ke-oxford-blue)' }}>Мы создаём не просто артистов —<br />мы создаём бренды.</p>
      <div style={{ position: 'absolute', left: 60, bottom: 60, width: 840, display: 'flex', flexDirection: 'column', gap: 30 }}>
        <p style={{ ...deckBodyLight, color: 'var(--ke-oxford-blue)' }}>Key Entertainment открывает новые возможности для:</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <ListChip title="начинающих артистов" subtitle="старт и быстрый рост" background="var(--ke-blue-600)" ink="var(--ke-lavender)" />
          <ListChip title="состоявшихся артистов" subtitle="масштабирование и новые рынки" background="var(--ke-navy-deep)" ink="var(--ke-lavender)" />
          <ListChip title="инвесторов и партнёров" subtitle="прозрачные и прогнозируемые вложения" background="var(--ke-oxford-blue)" ink="var(--ke-lavender)" />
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
      <div style={{ position: 'absolute', left: 60, top: 60, width: 1800 }}><DeckHeader ground="light" handle="@keyentertainment.kz" /></div>
      <h2 style={{ ...deckTitleLight, color: 'var(--ke-oxford-blue)', width: 1800 }}>Кто мы и зачем мы нужны</h2>
    </Canvas>
  );
}

/* Key figures: periwinkle bento bleeding off the left edge + side card with chips. */
function BentoStatsSlide({ scale = 1, stats = [['30 000 000+', 'прослушиваний'], ['туры', 'в 4 странах'], ['1 000+', 'треков'], ['20+', 'надежных партнеров']], chips = ['миллионы слушателей', 'доход от музыки', 'выход на международные сцены', 'поддержка брендов'] }) {
  const pos = [[0, 316, 694], [694 + 16, 316, 404, '0 30px 0 0'], [0, 706, 442], [442 + 16, 706, 616]];
  return (
    <Canvas scale={scale} background="var(--ke-tropical-indigo)">
      <div style={{ position: 'absolute', left: 60, top: 60, width: 1800 }}><DeckHeader ground="indigo" handle="@keyentertainment.kz" /></div>
      <h2 style={{ ...deckTitleLight, color: 'var(--ke-white)', width: 1800 }}>Key Entertainment в цифрах</h2>
      {stats.map(([v, l], i) => <StatTile key={i} value={v} label={l} radius={pos[i][3] ?? 0} style={{ position: 'absolute', left: pos[i][0], top: pos[i][1], width: pos[i][2], height: 374 }} />)}
      <div style={{ position: 'absolute', left: 1118, top: 316, width: 742, height: 810, borderRadius: 30, background: 'var(--ke-periwinkle)', padding: 40, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 40, overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 30, alignItems: 'center', color: 'var(--ke-oxford-blue)' }}>
          <Icon name="HugeIconUserSolidUser" size={82} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 48, lineHeight: 1, letterSpacing: 'var(--tracking-deck)' }}>Что это значит<br />для артиста:</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{chips.map((c) => <ListChip key={c} title={c} />)}</div>
      </div>
    </Canvas>
  );
}

/* Two-card comparison on white: blue-50 card with blue-100 chips, and the inverse. */
function CompareSlide({ scale = 1, title = 'Системный PR', left = ['Что делает', 'PR менеджер', ['контролирует повестку', 'управляет инфоповодами', 'формирует репутацию артиста']], right = ['Зачем', 'это нужно', ['кризис превращается в рост', 'репутация работает как капитал', 'интерес к артисту поддерживается даже без релизов']] }) {
  const Card = ({ head, items, bg, chip, x }) => (
    <div style={{ position: 'absolute', left: x, top: 316, width: 890, height: 704, borderRadius: 30, background: bg, padding: 40, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 40 }}>
      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 48, lineHeight: 1, letterSpacing: 'var(--tracking-deck)', color: 'var(--ke-oxford-blue)' }}>{head[0]}<br />{head[1]}</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{items.map((t) => <ListChip key={t} title={t} background={chip} />)}</div>
    </div>
  );
  return (
    <Canvas scale={scale}>
      <div style={{ position: 'absolute', left: 60, top: 60, width: 1800 }}><DeckHeader ground="light" handle="@keyentertainment.kz" /></div>
      <h2 style={{ ...deckTitleLight, color: 'var(--ke-oxford-blue)', width: 1800 }}>{title}</h2>
      <Card head={left} items={left[2]} bg="var(--ke-blue-50)" chip="var(--ke-blue-100)" x={60} />
      <Card head={right} items={right[2]} bg="var(--ke-blue-100)" chip="var(--ke-blue-50)" x={970} />
    </Canvas>
  );
}

/* ── Document style: brandbook grid (108px margin), Manrope ── */

/* Client-segment page: Manrope title, intro, four tier cards + custom card. */
function PackagesSlide({ scale = 1, title = 'Независимые музыканты и группы', intro = 'Эти артисты могут искать возможности распространять свою музыку шире, а также получить профессиональное сведение и мастеринг для своих треков.', tiers = [
  ['Старт', ['Распространение музыки через различные платформы', 'Базовый мастеринг и сведение треков', 'Создание и поддержка профилей на популярных платформах']],
  ['Профессионал', ['Полный цикл сведения и мастеринга треков', 'Распространение музыки и организация промо-кампаний', 'Букинг выступлений и организация туров']],
  ['Управление карьерой', ['Предоставление менеджера', 'Консультации по стратегии карьеры', 'Поддержка в переговорах о контрактах']],
  ['Полный цикл', ['Полное управление артистом, включая брендинг', 'Сведение, мастеринг и производство музыки', 'PR, маркетинг и организация туров']],
] }) {
  const tones = ['blue', 'violet', 'grey', 'lime'];
  return (
    <Canvas scale={scale}>
      <h2 style={{ position: 'absolute', left: 108, top: 108, margin: 0, fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 72, lineHeight: 1, color: 'var(--ke-navy-deep)' }}>{title}</h2>
      <div style={{ position: 'absolute', left: 108, top: 220, width: 1704, display: 'flex', flexDirection: 'column', gap: 48 }}>
        <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: 24, lineHeight: 1.25, color: 'var(--ke-ink)' }}>{intro}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'stretch' }}>{tiers.map(([n, items], i) => <PackageCard key={n} tone={tones[i]} name={n} items={items} style={{ flex: 1 }} />)}</div>
          <PackageCard tone="custom" name="Кастом">Пакет услуг, полностью адаптированный под специфические нужды и требования. Может включать любую комбинацию услуг, предлагаемых вашей компанией.</PackageCard>
        </div>
      </div>
    </Canvas>
  );
}





Object.assign(window, { Canvas, MissionSlide, PhotoBandSlide, BentoStatsSlide, CompareSlide, PackagesSlide });
