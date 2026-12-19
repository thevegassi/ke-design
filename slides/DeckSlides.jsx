const { Photo, DeckHeader, GlassRow, NavyCard, Icon, HandlePill } = window.KeyEntertainmentDesignSystem_27049e;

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

/* Mission (2025 deck layout in core colours): white text half with oxford-blue
   rows, duotone photo half. */
function MissionSlide({ scale = 1 }) {
  return (
    <Canvas scale={scale}>
      <Photo src={DECK_PHOTO} treatment="duotone" style={{ position: 'absolute', right: 0, top: 0, width: 960, height: 1080 }} />
      <div style={{ position: 'absolute', left: 60, top: 60, width: 1800 }}><DeckHeader ground="photo" handle="@account" /></div>
      <h2 style={{ ...deckTitleLight, color: 'var(--ke-oxford-blue)', width: 840 }}>Наша миссия</h2>
      <p style={{ ...deckBodyLight, position: 'absolute', left: 60, top: 300, width: 840, color: 'var(--ke-oxford-blue)' }}>Мы создаём не просто артистов —<br />мы создаём бренды.</p>
      <div style={{ position: 'absolute', left: 60, top: 520, width: 840, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <p style={{ ...deckBodyLight, fontSize: 32, color: 'var(--ke-oxford-blue)' }}>Key Entertainment открывает новые возможности для:</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <GlassRow ground="light" caption="старт и быстрый рост">начинающих артистов</GlassRow>
          <GlassRow ground="light" caption="масштабирование и новые рынки">состоявшихся артистов</GlassRow>
          <GlassRow ground="light" caption="прозрачные и прогнозируемые вложения">инвесторов и партнёров</GlassRow>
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

/* Who we are (English deck, white): title and intro top-left, then a bento of
   navy cards bleeding off the right and bottom edges. */
function AboutSlide({ scale = 1, title = 'Кто мы', intro = 'Key Entertainment — команда с более чем 10-летним опытом: эксперты в музыке, брендинге, PR и маркетинге. Мы соединяем артистов, компании и площадки и превращаем проекты в системный инструмент роста, репутации и прибыли.', mission = 'создать прозрачную систему сотрудничества артистов, брендов и площадок, где каждый получает рост, прибыль и репутацию.', goal = 'повышать ценность и капитализацию бренда артиста.', history = 'Компания основана в 2015 году. За 10 лет — путь от сети музыкальных студий в шести городах Казахстана до крупной продюсерской и коммуникационной структуры.' }) {
  return (
    <Canvas scale={scale}>
      <div style={{ position: 'absolute', left: 60, top: 60, width: 1800 }}><DeckHeader ground="light" section="Key Entertainment" folio="01" handle="@account" /></div>
      <h2 style={{ ...deckTitleLight, color: 'var(--ke-oxford-blue)', width: 700 }}>{title}</h2>
      <p style={{ ...deckBodyLight, fontSize: 32, position: 'absolute', left: 60, top: 307, width: 684, color: 'var(--ke-oxford-blue)' }}>{intro}</p>
      <NavyCard title="Миссия" icon="HugeIconInterfaceSolidGlobe" style={{ position: 'absolute', left: 814, top: 180, width: 1136, height: 391 }}>{mission}</NavyCard>
      <NavyCard title="Наша цель" icon="HugeIconBusinessSolidTarget" iconPlace="bottom-right" style={{ position: 'absolute', left: -30, top: 581, width: 834, height: 529, paddingLeft: 90 }}>{goal}</NavyCard>
      <NavyCard title="История" style={{ position: 'absolute', left: 814, top: 581, width: 1136, height: 529 }}>{history}</NavyCard>
    </Canvas>
  );
}

/* Section intro (English deck, white): title, two-column intro, then a
   full-bleed `mono` photo band filling the lower half. */
function PhotoIntroSlide({ scale = 1, section = 'Key Booking Agency', folio = '16', title = 'Key Booking Agency', left = 'Key Booking Agency — новая система управления, в которой партнёры получают полный цикл услуг в одной структуре.', right = 'Мы объединяем интересы артистов, организаторов и брендов и создаём эффективные события любого масштаба: от концепции и логистики до аналитики и финансов.' }) {
  return (
    <Canvas scale={scale}>
      <div style={{ position: 'absolute', left: 60, top: 60, width: 1800 }}><DeckHeader ground="light" section={section} folio={folio} handle="@account" /></div>
      <h2 style={{ ...deckTitleLight, color: 'var(--ke-oxford-blue)', width: 1800 }}>{title}</h2>
      <p style={{ ...deckBodyLight, fontSize: 32, position: 'absolute', left: 60, top: 307, width: 580, color: 'var(--ke-oxford-blue)' }}>{left}</p>
      <p style={{ ...deckBodyLight, fontSize: 32, position: 'absolute', left: 714, top: 307, width: 1146, color: 'var(--ke-oxford-blue)' }}>{right}</p>
      <Photo src={DECK_PHOTO} treatment="mono" style={{ position: 'absolute', left: 0, top: 494, width: 1920, height: 586 }} />
    </Canvas>
  );
}

/* Audience page (English deck, white): a light card with an icon tile,
   heading, oxford-blue chips and a result line, beside a mosaic of `mono`
   photo tiles (16px radius, 12px gaps). */
function MosaicSlide({ scale = 1, section = 'Key Booking Agency', folio = '19', title = 'Для кого?', heading = 'Организаторам и компаниям', body = 'Сервис для тех, кто проводит события любого масштаба — от частных мероприятий до больших фестивалей и корпоративов.', chips = ['подбор и букинг артистов', 'райдер и логистика', 'договоры и документы', 'PR и контент после события', 'координация на площадке и аналитика'], result = 'решение под ключ без лишних рисков и бюрократии.' }) {
  const tile = (x, y, w, h) => <Photo key={x + '-' + y} src={DECK_PHOTO} treatment="mono" style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 16 }} />;
  const t = { textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', letterSpacing: 'var(--tracking-deck)', color: 'var(--ke-oxford-blue)', margin: 0 };
  return (
    <Canvas scale={scale}>
      <div style={{ position: 'absolute', left: 60, top: 60, width: 1800 }}><DeckHeader ground="light" section={section} folio={folio} handle="@account" /></div>
      <h2 style={{ ...deckTitleLight, color: 'var(--ke-oxford-blue)', width: 1800 }}>{title}</h2>
      <div style={{ position: 'absolute', left: 60, top: 326, width: 894, height: 694, borderRadius: 16, background: 'var(--ke-blue-50)', padding: 30, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 30 }}>
        <div style={{ display: 'flex', gap: 30 }}>
          <div style={{ width: 220, height: 220, flexShrink: 0, borderRadius: 16, background: 'var(--ke-blue-100)', display: 'grid', placeItems: 'center' }}><Icon name="HugeIconInterfaceSolidHome" size={110} style={{ color: 'var(--ke-oxford-blue)', opacity: 0.4 }} /></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingTop: 20 }}>
            <p style={{ ...t, fontWeight: 600, fontSize: 36 }}>{heading}</p>
            <p style={{ ...t, fontSize: 28, lineHeight: 1.15 }}>{body}</p>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{chips.map((c) => <GlassRow key={c} ground="light" size={26} scale={0.8} style={{ borderRadius: 8 }}>{c}</GlassRow>)}</div>
        <p style={{ ...t, fontSize: 28, lineHeight: 1.15, marginTop: 'auto' }}><b style={{ fontWeight: 700 }}>Результат:</b> {result}</p>
      </div>
      {[tile(966, 326, 290, 290), tile(966, 628, 290, 392), tile(1268, 326, 290, 400), tile(1268, 738, 290, 282), tile(1570, 326, 290, 222), tile(1570, 560, 290, 222), tile(1570, 794, 290, 226)]}
    </Canvas>
  );
}

/* Split (2025 deck): a coloured text panel on the left half, a tinted photo on
   the right. Three tones, each with its own photo treatment and rows:
   navy  — lime title, white copy, outlined rows; cobalt `mono` photo with a
           thin lime line traced along a contour of the image.
   lime  — oxford-blue title and copy, solid oxford-blue rows; `lime` photo.
   pale  — #F4FFCC panel, oxford-blue type, #DEFF66 rows; cobalt `mono` photo. */
const SPLIT = {
  navy: { bg: 'var(--surface-deck)', title: 'var(--ke-lime)', ink: 'var(--ke-white)', photo: 'mono', header: 'dark', row: { variant: 'outline' }, foot: 'var(--ke-lime)' },
  lime: { bg: 'var(--ke-lime)', title: 'var(--ke-oxford-blue)', ink: 'var(--ke-oxford-blue)', photo: 'lime', header: 'light', row: { ground: 'light' }, foot: 'var(--ke-oxford-blue)' },
  pale: { bg: 'var(--ke-lime-100)', title: 'var(--ke-oxford-blue)', ink: 'var(--ke-oxford-blue)', photo: 'mono', header: 'light', row: { ground: 'lime' }, foot: 'var(--ke-oxford-blue)' },
};
function SplitSlide({ scale = 1, tone = 'navy', title = 'Почему дистрибуции недостаточно?', intro = 'Сегодня мало просто загрузить трек в Apple Music или Spotify. Артисту нужны данные, которые формируют его ценность:', rows = [['где и кто слушает'], ['сколько создаётся контента под трек'], ['кто использует музыку', 'блогеры, бренды, инфлюенсеры']], foot = 'Эта аналитика — основа рекламных контрактов, инвестиций и выхода на международные сцены.' }) {
  const k = SPLIT[tone];
  return (
    <Canvas scale={scale} background={k.bg}>
      <Photo src={DECK_PHOTO} treatment={k.photo} style={{ position: 'absolute', right: 0, top: 0, width: 960, height: 1080 }} />
      {tone === 'navy' ? <svg aria-hidden="true" viewBox="0 0 960 1080" style={{ position: 'absolute', right: 0, top: 0, width: 960, height: 1080 }}><path d="M0 610 C 260 560, 640 560, 960 640" fill="none" stroke="var(--ke-lime)" strokeWidth="3" /></svg> : null}
      <div style={{ position: 'absolute', left: 60, top: 60, width: 1800 }}><DeckHeader ground={k.header === 'dark' ? 'dark' : 'light'} handle="" /></div>
      <HandlePill color="var(--ke-lime)" style={{ position: 'absolute', right: 60, top: 60 }}>@account</HandlePill>
      <h2 style={{ ...deckTitleLight, top: 190, color: k.title, width: 840 }}>{title}</h2>
      <div style={{ position: 'absolute', left: 60, top: 460, width: 840, display: 'flex', flexDirection: 'column', gap: 30 }}>
        <p style={{ ...deckBodyLight, fontSize: 32, color: k.ink }}>{intro}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {rows.map(([r, c]) => <GlassRow key={r} {...k.row} caption={c} size={28} style={{ padding: 22 }}>{r}</GlassRow>)}
        </div>
      </div>
      <p style={{ ...deckBodyLight, fontSize: 30, fontWeight: tone === 'navy' ? 400 : 700, position: 'absolute', left: 60, bottom: 60, width: 840, color: k.foot }}>{foot}</p>
    </Canvas>
  );
}

Object.assign(window, { Canvas, AboutSlide, MissionSlide, PhotoBandSlide, PhotoIntroSlide, MosaicSlide, SplitSlide });
