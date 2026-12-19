const { useState, useEffect } = React;
const { Logo, Icon, Photo, TaglineLockup, ReleaseCover, StreamingCard, GlassRow, GlassPanel, NavyCard, HandlePill, Button } = window.KeyEntertainmentDesignSystem_27049e;

const PHOTO = '../../assets/images/photo-placeholder.svg';

function useWidth() {
  const [w, setW] = useState(typeof window === 'undefined' ? 1440 : window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

const NAV = [['#about', 'О нас'], ['#lines', 'Направления'], ['#packages', 'Пакеты'], ['#releases', 'Релизы'], ['#contacts', 'Контакты']];

/* web scale for glass components: 1920-px deck sizes → page sizes */
function useGlass() {
  const w = useWidth();
  return w < 768 ? 0.5 : w < 1280 ? 0.55 : 0.62;
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onResize = () => { if (window.innerWidth > 1024) setOpen(false); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, [open]);
  return (
    <header className="ke-header">
      <div className="ke-wrap">
        <a href="#top" aria-label="Key Entertainment — на главную"><Logo height={36} color="var(--ke-logo-ink)" markColor="var(--ke-oxford-blue)" /></a>
        <nav className="ke-nav" aria-label="Основная навигация">{NAV.map(([h, l]) => <a key={h} href={h}>{l}</a>)}</nav>
        <div className="ke-header-actions">
          <HandlePill className="ke-handle" scale={0.5} />
          <Button className="ke-cta" size={16} href="#contacts">Отправить демо</Button>
          <button type="button" className="ke-burger" aria-label={open ? 'Закрыть меню' : 'Меню'} aria-expanded={open} aria-controls="ke-mobile-nav" onClick={() => setOpen(!open)}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">{open ? <path d="M7 7l14 14M21 7L7 21" /> : <path d="M4 8h20M4 14h20M4 20h20" />}</svg>
          </button>
        </div>
      </div>
      <nav id="ke-mobile-nav" className={`ke-mobile-nav${open ? ' open' : ''}`} aria-label="Мобильная навигация" hidden={!open}>{NAV.map(([h, l]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}</nav>
    </header>
  );
}

/* Cover: the title slide on the web grid — white ground,
   KEY / ENTERTAINMENT in oxford blue over the Pattern 3 band, tagline. */
function Hero() {
  return (
    <section id="top" className="ke-hero">
      <div className="ke-wrap">
        <div className="ke-hero-band" aria-hidden="true" />
        <h1 className="ke-display"><span>Key</span><span>Entertainment</span></h1>
        <div className="ke-hero-foot">
          <p className="ke-hero-sub">ваш партнер в мире музыки</p>
          <div className="ke-hero-actions">
            <Button variant="dark" href="#packages">Выбрать пакет</Button>
            <Button variant="outline" href="#lines" style={{ color: 'var(--ke-oxford-blue)' }}>Направления</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Running label of a dark section: uppercase section name + folio, as in
   the slide running header. */
function Label({ children, folio }) {
  return <div className="ke-label"><span>{children}</span><b>{folio}</b></div>;
}

function WhoWeAre() {
  return (
    <section className="ke-band ke-dark">
      <Photo src={PHOTO} treatment="duotone" blur={7} fade style={{ position: 'absolute', inset: 0 }} />
      <div className="ke-wrap">
        <p className="ke-band-quote">Музыка — это только начало.<br />Сегодня карьера артиста = бизнес.</p>
        <div className="ke-stack" style={{ gap: 20 }}>
          <p className="ke-lead"><b style={{ fontWeight: 800 }}>Key Entertainment</b> — управляющая компания для артистов. Мы сопровождаем от первого релиза до рекламных контрактов и международных туров.</p>
          <p className="ke-lead">Наша цель — повышать ценность и капитализацию бренда артиста.</p>
        </div>
      </div>
    </section>
  );
}

/* Who we are (white): title + intro, bento of navy cards. */
function About() {
  const g = useGlass();
  return (
    <section id="about" className="ke-section ke-light">
      <div className="ke-wrap ke-about">
        <div className="ke-about-text">
          <Label folio="01">Кто мы</Label>
          <h2 className="ke-h1">Кто мы</h2>
          <p className="ke-lead">Команда с более чем 10-летним опытом: эксперты в музыке, брендинге, PR и маркетинге. Мы соединяем артистов, компании и площадки и превращаем проекты в системный инструмент роста, репутации и прибыли.</p>
        </div>
        <NavyCard className="ke-about-mission" scale={g} title="Миссия" icon="HugeIconInterfaceSolidGlobe" iconSize={200}>создать прозрачную систему сотрудничества артистов, брендов и площадок, где каждый получает рост, прибыль и репутацию.</NavyCard>
        <NavyCard className="ke-about-goal" scale={g} title="Наша цель" icon="HugeIconBusinessSolidTarget" iconSize={200} iconPlace="bottom-right">повышать ценность и капитализацию бренда артиста.</NavyCard>
        <NavyCard className="ke-about-history" scale={g} title="История">Компания основана в 2015 году. За 10 лет — путь от сети музыкальных студий в шести городах Казахстана до крупной продюсерской и коммуникационной структуры.</NavyCard>
      </div>
    </section>
  );
}

const LINES = [
  { icon: 'HugeIconMultimediaAndAudio', label: 'Music Label', text: 'A&R и развитие артистов под руководством опытных кураторов индустрии.' },
  { icon: 'HugeIconInterfaceSolidGlobe', label: 'Distribution', text: 'Дистрибуция релизов на все площадки с комиссией 0%.' },
  { icon: 'HugeIconInterfaceSolidTicket', label: 'Booking Agency', text: 'Организация концертов, подбор площадок и продвижение.' },
  { icon: 'HugeIconBusinessSolidChart', label: 'Records', text: 'Студия: запись, сведение и мастеринг.' },
];
function BusinessLines() {
  const g = useGlass();
  return (
    <section id="lines" className="ke-section">
      <div className="ke-wrap">
        <Label folio="02">Направления</Label>
        <div className="ke-section-head"><h2 className="ke-h1">Четыре направления</h2><p className="ke-lead">Независимый музыкальный лейбл полного цикла: всё, что нужно артисту, в одной команде.</p></div>
        <div className="ke-grid-4">
          {LINES.map((l) => <GlassPanel key={l.label} scale={g} icon={l.icon} title={l.label}>{l.text}</GlassPanel>)}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const g = useGlass();
  const stats = [['30M+', 'прослушиваний'], ['туры', 'в 4 странах'], ['1 000+', 'треков'], ['20+', 'надежных партнеров']];
  return (
    <section className="ke-section">
      <div className="ke-wrap">
        <Label folio="03">Цифры</Label>
        <div className="ke-section-head"><h2 className="ke-h1">Key Entertainment в цифрах</h2></div>
        <div className="ke-stats">
          <div className="ke-stats-grid">
            {stats.map(([v, l]) => <GlassPanel key={v} scale={g} value={v} style={{ justifyContent: 'flex-end' }}>{l}</GlassPanel>)}
          </div>
          <div className="ke-rows">
            <div className="ke-rows-head"><Icon name="HugeIconUserSolidUser" size={40} style={{ color: 'var(--ke-lime)', flexShrink: 0 }} /><span className="ke-h3">Что это значит для артиста</span></div>
            {['миллионы слушателей', 'доход от музыки', 'выход на международные сцены', 'поддержка брендов'].map((t) => <GlassRow key={t} scale={g}>{t}</GlassRow>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Mission() {
  const g = useGlass();
  return (
    <section className="ke-split ke-light">
      <div className="ke-split-text">
        <Label folio="04">Для кого</Label>
        <h2 className="ke-h1">Мы создаём бренды</h2>
        <p className="ke-lead">Мы создаём не просто артистов — мы создаём бренды. Key Entertainment открывает новые возможности для:</p>
        <div className="ke-rows">
          <GlassRow ground="light" scale={g} caption="старт и быстрый рост">начинающих артистов</GlassRow>
          <GlassRow ground="light" scale={g} caption="масштабирование и новые рынки">состоявшихся артистов</GlassRow>
          <GlassRow ground="light" scale={g} caption="прозрачные и прогнозируемые вложения">инвесторов и партнёров</GlassRow>
        </div>
      </div>
      <Photo className="ke-split-photo" src={PHOTO} treatment="mono" />
    </section>
  );
}

function Packages() {
  const g = useGlass();
  const tiers = [
    ['Старт', ['Дистрибуция на все площадки', 'Базовый мастеринг и сведение', 'Профили на популярных платформах']],
    ['Профессионал', ['Полный цикл сведения и мастеринга', 'Промо-кампании', 'Букинг выступлений и туров']],
    ['Управление карьерой', ['Персональный менеджер', 'Стратегия карьеры', 'Переговоры о контрактах']],
    ['Полный цикл', ['Управление артистом и брендинг', 'Производство музыки', 'PR, маркетинг и туры']],
  ];
  return (
    <section id="packages" className="ke-section">
      <div className="ke-wrap">
        <Label folio="05">Пакеты</Label>
        <div className="ke-section-head"><h2 className="ke-h1">Независимые музыканты и группы</h2><p className="ke-lead">Для тех, кто хочет распространять свою музыку шире, получить профессиональное сведение и мастеринг, выступать и развивать карьеру.</p></div>
        <div className="ke-rows">
          <div className="ke-grid-4">
            {tiers.map(([n, items]) => <GlassPanel key={n} scale={g} title={n} titleInk="var(--ke-lime)" items={items} />)}
          </div>
          <GlassRow scale={g}><b style={{ fontWeight: 700, color: 'var(--ke-lime)' }}>Кастом</b> — пакет под ваши задачи: любая комбинация услуг из пакетов выше.</GlassRow>
        </div>
      </div>
    </section>
  );
}

function Releases() {
  const w = useWidth();
  const items = [['Sol tüni', 'R-ONE', 'top'], ['Bilemin', 'AZEQE feat. Diana Ismail', 'corner'], ['Puerto-Rico', 'Kalifarniya', 'top'], ['Enbek', 'AyaFunk', 'corner']];
  return (
    <section id="releases" className="ke-section ke-light">
      <div className="ke-wrap">
        <div className="ke-section-head"><h2 className="ke-h1">Новые релизы</h2></div>
        <div className="ke-releases">
          {items.map(([t, a, m]) => (
            <a key={t} className="ke-release" href="#releases">
              <div className="ke-release-art"><ReleaseCover image={PHOTO} size={600} mark={m} /></div>
              <b>{t}</b><span>{a}</span>
            </a>
          ))}
        </div>
        <div className="ke-listen"><StreamingCard scale={w < 480 ? 0.6 : w < 768 ? 0.8 : 1} style={{ boxShadow: 'inset 0 0 0 1px rgba(12,35,80,.1)' }} /></div>
      </div>
    </section>
  );
}

const CONTACTS = [
  ['TablerIconBrandInstagram', '@account', 'https://instagram.com/'],
  ['TablerIconBrandYoutube', '@channel', 'https://youtube.com/'],
  ['TablerIconBrandTelegram', 't.me/channel', 'https://t.me/'],
  ['TablerIconMail', 'name@company.com', 'mailto:name@company.com'],
];
function Contacts() {
  const g = useGlass();
  return (
    <section id="contacts" className="ke-section">
      <div className="ke-wrap">
        <h2 className="ke-h1" style={{ color: 'var(--ke-white)' }}>Давайте работать вместе</h2>
        <div className="ke-contact-grid">
          {CONTACTS.map(([i, l, href]) => (
            <a key={l} className="ke-contact-link" href={href}>
              <GlassRow scale={g}>
                <span style={{ display: 'flex', gap: 16, alignItems: 'center' }}><Icon name={i} size={28} style={{ color: 'var(--ke-lime)', flexShrink: 0 }} />{l}</span>
              </GlassRow>
            </a>
          ))}
        </div>
        <a className="ke-contact-url" href="#top">www.site.kz</a>
      </div>
    </section>
  );
}

/* Navy ground behind consecutive dark sections: navy gradient,
   soft lime glow, tiled-mark watermark at 12%. */
function Deck({ children }) {
  return (
    <div className="ke-deck ke-dark">
      <div className="ke-deck-glow" aria-hidden="true" />
      <div className="ke-deck-mark" aria-hidden="true" />
      {children}
    </div>
  );
}

function SiteFooter() {
  const w = useWidth();
  return (
    <footer className="ke-footer ke-dark">
      <div className="ke-footer-pattern" aria-hidden="true" />
      <div className="ke-wrap">
        <div className="ke-footer-top">
          <Logo height={w < 768 ? 44 : 60} color="var(--ke-white)" markColor="var(--ke-lime)" />
          <TaglineLockup layout="wide" size={w < 768 ? 18 : 28} />
        </div>
        <div className="ke-footer-bottom">
          <div className="ke-socials">{['TablerIconBrandInstagram', 'TablerIconBrandYoutube', 'TablerIconBrandTiktok', 'TablerIconBrandTelegram', 'TablerIconBrandVk'].map((n) => <a key={n} href="#top" aria-label={n.replace('TablerIconBrand', '')}><Icon name={n} size={28} /></a>)}</div>
          <span>© Key Entertainment · www.site.kz</span>
        </div>
      </div>
    </footer>
  );
}

function Site() {
  return (
    <div className="ke-site">
      <SiteHeader />
      <main>
        <Hero />
        <WhoWeAre />
        <About />
        <Deck>
          <BusinessLines />
          <Stats />
        </Deck>
        <Mission />
        <Deck><Packages /></Deck>
        <Releases />
        <Deck><Contacts /></Deck>
      </main>
      <SiteFooter />
    </div>
  );
}

Object.assign(window, { Site, SiteHeader, Hero, Label, WhoWeAre, About, BusinessLines, Stats, Mission, Packages, Releases, Contacts, Deck, SiteFooter });
