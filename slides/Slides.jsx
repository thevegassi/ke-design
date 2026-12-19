const { Logo, DeckHeader, GlassRow, GlassPanel, PatternField, HandlePill, Icon } = window.KeyEntertainmentDesignSystem_27049e;

/* Slide shell: 1920×1080 authored at true size, scaled to fit the frame it sits in.
   `theme="deck"` = navy gradient + tiled mark watermark (the dark theme).
   `theme="light"` = white page, oxford-blue ink. */
function Slide({ theme = 'deck', children, scale = 1, pattern = true }) {
  const dark = theme === 'deck';
  const inner = (
    <div style={{ position: 'relative', width: 1920, height: 1080, padding: 60, boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>{children}</div>
  );
  return (
    <div style={{ width: 1920 * scale, height: 1080 * scale, overflow: 'hidden', flexShrink: 0 }}>
      <div style={{ width: 1920, height: 1080, transform: `scale(${scale})`, transformOrigin: 'top left', background: dark ? 'var(--surface-deck)' : 'var(--ke-white)', position: 'relative', overflow: 'hidden' }}>
        {dark ? <div aria-hidden="true" style={{ position: 'absolute', left: 1240, top: 640, width: 754.613, height: 754.613, borderRadius: '50%', background: 'var(--ke-lime)', filter: 'blur(260px)', opacity: 0.55 }} /> : null}
        {dark ? <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(-56.071deg, rgba(255,255,255,.35) 38.86%, rgba(255,255,255,0) 89.23%)', mixBlendMode: 'overlay' }} /> : null}
        {pattern ? <img aria-hidden="true" src="../assets/patterns/pattern-deck-tile-lime.svg" alt="" style={{ position: 'absolute', left: 0, top: 0, width: 2808, opacity: dark ? 0.12 : 0.12, mixBlendMode: dark ? 'overlay' : 'normal' }} /> : null}
        {inner}
      </div>
    </div>
  );
}

const deckTitle = { textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', fontWeight: 800, fontSize: 80, lineHeight: 1, letterSpacing: 'var(--tracking-deck)', textTransform: 'uppercase', color: 'var(--ke-lime)', margin: 0 };
const deckBody = { textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', fontWeight: 400, fontSize: 32, lineHeight: 1.1, letterSpacing: 'var(--tracking-deck)', color: 'var(--ke-white)', margin: 0 };

/* 01 — Cover. Oversized KEY / ENTERTAINMENT set in Inter Bold at 233px. */
function TitleSlide({ scale = 1 }) {
  return (
    <Slide theme="light" scale={scale} pattern={false}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Logo height={60} color="var(--ke-logo-ink)" markColor="var(--ke-oxford-blue)" />
        <HandlePill>www.site.kz</HandlePill>
      </div>
      <div style={{ position: 'absolute', left: 60, top: 170, width: 1800, height: 339, opacity: 0.2, overflow: 'hidden' }}>
        <img src="../assets/patterns/pattern-3-navy.svg" alt="" style={{ width: 1800 }} />
      </div>
      <div style={{ position: 'absolute', left: 46, top: 567, display: 'flex', flexDirection: 'column', gap: 31 }}>
        {['KEY', 'ENTERTAINMENT'].map(w => (
          <span key={w} style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', fontWeight: 700, fontSize: 233, lineHeight: 0.9, letterSpacing: 'var(--tracking-deck-hero)', color: 'var(--ke-oxford-blue)' }}>{w}</span>
        ))}
      </div>
      <span style={{ position: 'absolute', left: 60, top: 976, textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', fontWeight: 400, fontSize: 60, lineHeight: 0.9, letterSpacing: 'var(--tracking-deck)', color: 'var(--ke-oxford-blue)' }}>your partner in the world of music</span>
    </Slide>
  );
}

/* 02 — Chapter divider. Number, title, and the inventory of what follows. */
function ChapterSlide({ scale = 1, number = '01', title = 'Key Distribution', blurb = 'Release delivery, playlist support, verification, analytics, royalty reporting' }) {
  return (
    <Slide scale={scale}>
      <DeckHeader />
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 48 }}>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', fontWeight: 700, fontSize: 233, lineHeight: 0.9, letterSpacing: 'var(--tracking-deck-hero)', color: 'var(--ke-lime)' }}>{number}</span>
        <h2 style={{ ...deckTitle, fontSize: 96, textTransform: 'none', color: 'var(--ke-white)' }}>{title}</h2>
        <p style={{ ...deckBody, maxWidth: 1200, opacity: 0.75 }}>{blurb}</p>
      </div>
    </Slide>
  );
}

/* 03 — List slide. The deck's default content page: lime title + glass rows. */
function ListSlide({ scale = 1, section = 'Key Distribution Services', folio = '04', title = 'Our services include:', full = [], pairs = [] }) {
  return (
    <Slide scale={scale}>
      <DeckHeader section={section} folio={folio} />
      <div style={{ marginTop: 80, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <h2 style={deckTitle}>{title}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {full.map((r, i) => <GlassRow key={i}>{r}</GlassRow>)}
          {pairs.map((p, i) => (
            <div key={i} style={{ display: 'flex', gap: 10 }}>
              <GlassRow style={{ flex: 1 }}>{p[0]}</GlassRow>
              <GlassRow style={{ flex: 1 }}>{p[1]}</GlassRow>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  );
}

/* 04 — Services grid. Huge-icon solid glyph per business line, on glass panels. */
function ServicesSlide({ scale = 1, title = 'What we do', items = [] }) {
  return (
    <Slide scale={scale}>
      <DeckHeader section={title} folio="02" />
      <div style={{ marginTop: 80, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <h2 style={deckTitle}>{title}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10 }}>
          {items.map((it, i) => <GlassPanel key={i} icon={it.icon} title={it.label}>{it.body}</GlassPanel>)}
        </div>
      </div>
    </Slide>
  );
}

/* 05 — Numbers. Big lime figures on glass panels; optional side list of what
   the figures mean (glass rows under a white heading). */
function StatSlide({ scale = 1, title = 'Key in numbers', stats = [], side }) {
  return (
    <Slide scale={scale}>
      <DeckHeader section={title} folio="03" />
      <div style={{ marginTop: 80, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <h2 style={deckTitle}>{title}</h2>
        <div style={{ display: 'flex', gap: 10, alignItems: 'stretch' }}>
          <div style={{ flex: side ? 2 : 1, display: 'grid', gridTemplateColumns: `repeat(${side ? 2 : Math.max(stats.length, 1)},1fr)`, gap: 10 }}>
            {stats.map((st, i) => <GlassPanel key={i} value={st.value} style={{ justifyContent: 'flex-end', minHeight: side ? 300 : 380 }}>{st.label}</GlassPanel>)}
          </div>
          {side ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', gap: 24, alignItems: 'center', padding: '10px 0 30px' }}>
                <Icon name={side.icon || 'HugeIconUserSolidUser'} size={64} style={{ color: 'var(--ke-lime)', flexShrink: 0 }} />
                <span style={{ ...deckBody, fontWeight: 600, fontSize: 40 }}>{side.title}</span>
              </div>
              {side.items.map((t) => <GlassRow key={t}>{t}</GlassRow>)}
            </div>
          ) : null}
        </div>
      </div>
    </Slide>
  );
}

/* Comparison. Two columns, each an icon + two-line heading over rows
   (replaces the 2025 deck's pastel cards). `ground="light"`: white slide,
   oxford-blue icons and headings, solid oxford-blue rows. */
function CompareSlide({ scale = 1, ground = 'dark', section = 'PR', folio = '07', title = 'Системный PR', left = { icon: 'HugeIconUserSolidUser', head: ['Что делает', 'PR менеджер'], items: ['контролирует повестку', 'управляет инфоповодами', 'формирует репутацию артиста'] }, right = { icon: 'HugeIconCommunicationSolidBroadcast', head: ['Зачем', 'это нужно'], items: ['кризис превращается в рост', 'репутация работает как капитал', 'интерес к артисту поддерживается даже без релизов'] } }) {
  const light = ground === 'light';
  const ink = light ? 'var(--ke-oxford-blue)' : 'var(--ke-white)';
  const Col = ({ c }) => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 30, alignItems: 'center', paddingBottom: 30 }}>
        <Icon name={c.icon} size={82} style={{ color: light ? ink : 'var(--ke-lime)', flexShrink: 0 }} />
        <span style={{ ...deckBody, fontWeight: 600, fontSize: 48, lineHeight: 1, color: ink }}>{c.head[0]}<br />{c.head[1]}</span>
      </div>
      {c.items.map((t) => <GlassRow key={t} ground={ground}>{t}</GlassRow>)}
    </div>
  );
  return (
    <Slide scale={scale} theme={light ? 'light' : 'deck'} pattern={!light}>
      <DeckHeader section={section} folio={folio} ground={light ? 'light' : 'dark'} />
      <div style={{ marginTop: 80, display: 'flex', flexDirection: 'column', gap: 60 }}>
        <h2 style={{ ...deckTitle, color: light ? ink : 'var(--ke-lime)' }}>{title}</h2>
        <div style={{ display: 'flex', gap: 30 }}><Col c={left} /><Col c={right} /></div>
      </div>
    </Slide>
  );
}

/* Packages. Lime title, intro line, four glass panels with lime package names
   and dotted contents, and a full-width glass row for the custom package. */
function PackagesSlide({ scale = 1, section = 'Пакеты', folio = '08', title = 'Начинающие артисты', intro = 'Полный комплекс услуг: от создания и продвижения музыки до управления карьерой и выступлений.', tiers = [
  ['Запуск карьеры', ['Запись, сведение и мастеринг первого релиза', 'Имидж артиста', 'Сайт и социальные сети']],
  ['Продвижение', ['Дистрибуция на все площадки', 'Организация выступлений и концертов', 'Развитие онлайн-присутствия']],
  ['Управление карьерой', ['Персональный менеджер', 'Стратегия карьеры', 'Переговоры о контрактах']],
  ['Полный сервис', ['Все услуги выше', 'Поддержка на всех этапах карьеры']],
], custom = 'пакет под ваши задачи: любая комбинация услуг из пакетов выше.' }) {
  return (
    <Slide scale={scale}>
      <DeckHeader section={section} folio={folio} />
      <div style={{ marginTop: 80, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <h2 style={deckTitle}>{title}</h2>
        <p style={{ ...deckBody, maxWidth: 1400, opacity: 0.75 }}>{intro}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${tiers.length},1fr)`, gap: 10 }}>
            {tiers.map(([n, items]) => <GlassPanel key={n} title={n} titleInk="var(--ke-lime)" items={items} style={{ padding: 30 }} />)}
          </div>
          {custom ? <GlassRow><b style={{ fontWeight: 700, color: 'var(--ke-lime)' }}>Кастом</b> — {custom}</GlassRow> : null}
        </div>
      </div>
    </Slide>
  );
}

/* 06 — Statement. One line, full bleed, lime on navy. */
function StatementSlide({ scale = 1, children = 'Distribution at 0%. Every stream, every territory, every payout accounted for.' }) {
  return (
    <Slide scale={scale}>
      <DeckHeader section="Why Key" folio="06" />
      <div style={{ margin: 'auto 0', maxWidth: 1600 }}>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', fontWeight: 600, fontSize: 96, lineHeight: 0.95, letterSpacing: 'var(--tracking-deck)', color: 'var(--ke-lime)', textWrap: 'balance' }}>{children}</span>
      </div>
    </Slide>
  );
}

/* 07 — Contact. Tabler brand glyphs + outlined pills. */
function ContactSlide({ scale = 1 }) {
  const links = [
    { icon: 'TablerIconBrandInstagram', label: '@account' },
    { icon: 'TablerIconBrandYoutube', label: '@channel' },
    { icon: 'TablerIconBrandTelegram', label: 't.me/channel' },
    { icon: 'TablerIconMail', label: 'name@company.com' },
    { icon: 'TablerIconBrandSpotify', label: 'Key Entertainment' },
    { icon: 'TablerIconPhoneCall', label: '+7 000 000 00 00' },
  ];
  return (
    <Slide scale={scale}>
      <DeckHeader section="Contacts" folio="23" />
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 60 }}>
        <h2 style={{ ...deckTitle, color: 'var(--ke-white)' }}>Let’s work together</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
          {links.map((l, i) => (
            <GlassRow key={i}><span style={{ display: 'flex', gap: 24, alignItems: 'center' }}><Icon name={l.icon} size={48} style={{ color: 'var(--ke-lime)', flexShrink: 0 }} />{l.label}</span></GlassRow>
          ))}
        </div>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', fontWeight: 300, fontSize: 60, letterSpacing: 'var(--tracking-deck)', color: 'var(--ke-lime)' }}>www.site.kz</span>
      </div>
    </Slide>
  );
}

Object.assign(window, { Slide, TitleSlide, ChapterSlide, ListSlide, ServicesSlide, StatSlide, CompareSlide, PackagesSlide, StatementSlide, ContactSlide });
