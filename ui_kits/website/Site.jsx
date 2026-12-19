const { useState, useEffect } = React;
const { Logo, Icon, Photo, TaglineLockup, ReleaseCover, StreamingCard, ServiceCard, PackageCard, StatTile, ListChip, GlassRow, HandlePill, Button } = window.KeyEntertainmentDesignSystem_27049e;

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

function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="ke-header">
      <div className="ke-wrap">
        <a href="#top" aria-label="Key Entertainment — на главную"><Logo height={36} color="var(--ke-logo-ink)" markColor="var(--ke-oxford-blue)" /></a>
        <nav className="ke-nav" aria-label="Основная навигация">{NAV.map(([h, l]) => <a key={h} href={h}>{l}</a>)}</nav>
        <div className="ke-header-actions">
          <HandlePill className="ke-handle" scale={0.5} />
          <Button className="ke-cta" size={16} href="#contacts">Отправить демо</Button>
          <button className="ke-burger" aria-label="Меню" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">{open ? <path d="M7 7l14 14M21 7L7 21" /> : <path d="M4 8h20M4 14h20M4 20h20" />}</svg>
          </button>
        </div>
      </div>
      <nav className={`ke-mobile-nav${open ? ' open' : ''}`} aria-label="Мобильная навигация">{NAV.map(([h, l]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}</nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="ke-section ke-hero">
      <div className="ke-wrap ke-stack">
        <h1 className="ke-display">Key Entertainment</h1>
        <p className="ke-hero-sub">Ваш партнер в мире музыки</p>
        <div className="ke-hero-actions">
          <Button variant="dark" href="#packages">Выбрать пакет</Button>
          <Button variant="outline" href="#lines" style={{ color: 'var(--ke-oxford-blue)' }}>Направления</Button>
        </div>
      </div>
      <div className="ke-wrap"><div className="ke-hero-pattern" aria-hidden="true" /></div>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section id="about" className="ke-band ke-dark">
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

function Mission() {
  const s = useWidth() < 768 ? 0.5 : 0.55;
  return (
    <section className="ke-split">
      <div className="ke-split-text">
        <h2 className="ke-h1">Наша миссия</h2>
        <p className="ke-lead">Мы создаём не просто артистов — мы создаём бренды.</p>
        <p className="ke-lead">Key Entertainment открывает новые возможности для:</p>
        <div className="ke-chips">
          <ListChip scale={s} title="начинающих артистов" subtitle="старт и быстрый рост" background="var(--ke-blue-600)" ink="var(--ke-lavender)" />
          <ListChip scale={s} title="состоявшихся артистов" subtitle="масштабирование и новые рынки" background="var(--ke-navy-deep)" ink="var(--ke-lavender)" />
          <ListChip scale={s} title="инвесторов и партнёров" subtitle="прозрачные и прогнозируемые вложения" background="var(--ke-oxford-blue)" ink="var(--ke-lavender)" />
        </div>
      </div>
      <Photo className="ke-split-photo" src={PHOTO} treatment="duotone" />
    </section>
  );
}

const LINES = [
  { icon: 'TablerIconMusic', label: 'Music Label', bg: 'var(--ke-blue-50)', ink: 'var(--ke-navy-deep)', text: 'A&R и развитие артистов под руководством опытных кураторов индустрии.' },
  { icon: 'TablerIconPlaylist', label: 'Distribution', bg: 'var(--ke-lavender)', ink: 'var(--ke-violet-ink)', text: 'Дистрибуция релизов на все площадки с комиссией 0%.' },
  { icon: 'TablerIconFlame', label: 'Booking Agency', bg: 'var(--ke-lime-50)', ink: 'var(--ke-olive)', text: 'Организация концертов, подбор площадок и продвижение.' },
  { icon: 'TablerIconMicrophone', label: 'Records', bg: 'var(--ke-off-white)', ink: 'var(--ke-grey-600)', text: 'Студия: запись, сведение и мастеринг.' },
];
function BusinessLines() {
  return (
    <section id="lines" className="ke-section">
      <div className="ke-wrap">
        <div className="ke-section-head"><h2 className="ke-h2">Четыре направления</h2><p className="ke-body">Независимый музыкальный лейбл полного цикла: всё, что нужно артисту, в одной команде.</p></div>
        <div className="ke-lines">
          {LINES.map((l) => <ServiceCard key={l.label} scale={0.667} icon={l.icon} label={l.label} background={l.bg} labelInk={l.ink} ink="var(--ke-ink)">{l.text}</ServiceCard>)}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const w = useWidth();
  const s = w < 768 ? 0.45 : w < 1280 ? 0.5 : 0.6;
  return (
    <section className="ke-section ke-stats">
      <div className="ke-wrap">
        <div className="ke-section-head"><h2 className="ke-h1">Key Entertainment в цифрах</h2></div>
        <div className="ke-bento">
          <StatTile scale={s} value="30 000 000+" label="прослушиваний" />
          <StatTile scale={s} value="туры" label="в 4 странах" radius="0 30px 0 0" />
          <StatTile scale={s} value="1 000+" label="треков" />
          <StatTile scale={s} value="20+" label="надежных партнеров" />
          <div className="ke-side">
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}><Icon name="HugeIconUserSolidUser" size={40} /><span className="ke-h3">Что это значит для артиста</span></div>
            <div className="ke-chips">
              {['миллионы слушателей', 'доход от музыки', 'выход на международные сцены', 'поддержка брендов'].map((t) => <ListChip key={t} scale={0.5} title={t} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Packages() {
  const s = 0.667;
  return (
    <section id="packages" className="ke-section" style={{ background: 'var(--ke-white)' }}>
      <div className="ke-wrap">
        <div className="ke-section-head"><h2 className="ke-h2" style={{ color: 'var(--ke-navy-deep)', fontFamily: 'var(--font-body)' }}>Независимые музыканты и группы</h2><p className="ke-body">Для тех, кто хочет распространять свою музыку шире, получить профессиональное сведение и мастеринг, выступать и развивать карьеру.</p></div>
        <div className="ke-packages">
          <PackageCard scale={s} tone="blue" name="Старт" items={['Распространение музыки через различные платформы', 'Базовый мастеринг и сведение треков', 'Создание и поддержка профилей на популярных платформах']} />
          <PackageCard scale={s} tone="violet" name="Профессионал" items={['Полный цикл сведения и мастеринга', 'Распространение музыки и организация промо-кампаний', 'Букинг выступлений и организация туров']} />
          <PackageCard scale={s} tone="grey" name="Управление карьерой" items={['Персональный менеджер', 'Консультации по стратегии карьеры', 'Поддержка в переговорах о контрактах']} />
          <PackageCard scale={s} tone="lime" name="Полный цикл" items={['Управление артистом, включая брендинг и стратегию развития', 'Сведение, мастеринг и производство музыки', 'PR и маркетинг, организация туров']} />
        </div>
        <PackageCard scale={s} tone="custom" name="Кастом" style={{ marginTop: 16 }}>Пакет услуг, полностью адаптированный под ваши задачи. Может включать любую комбинацию услуг из пакетов выше.</PackageCard>
      </div>
    </section>
  );
}

function Releases() {
  const w = useWidth();
  const items = [['Sol tüni', 'R-ONE', 'top'], ['Bilemin', 'AZEQE feat. Diana Ismail', 'corner'], ['Puerto-Rico', 'Kalifarniya', 'top'], ['Enbek', 'AyaFunk', 'corner']];
  return (
    <section id="releases" className="ke-section">
      <div className="ke-wrap">
        <div className="ke-section-head"><h2 className="ke-h2">Новые релизы</h2></div>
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
  ['TablerIconBrandInstagram', '@keymusicompany'],
  ['TablerIconBrandInstagram', '@keyentertainment.kz'],
  ['TablerIconBrandTelegram', 't.me/keymusickz'],
  ['TablerIconMail', 'keymusic@gmail.com'],
];
function Contacts() {
  return (
    <section id="contacts" className="ke-section ke-contacts ke-dark">
      <div className="ke-wrap">
        <h2 className="ke-h1" style={{ color: 'var(--ke-lime)' }}>Давайте работать вместе</h2>
        <div className="ke-contact-grid">
          {CONTACTS.map(([i, l]) => (
            <GlassRow key={l} size={20} style={{ alignItems: 'center' }}>
              <span style={{ display: 'flex', gap: 16, alignItems: 'center' }}><Icon name={i} size={28} style={{ color: 'var(--ke-lime)', flexShrink: 0 }} />{l}</span>
            </GlassRow>
          ))}
        </div>
        <a className="ke-contact-url" href="https://www.keyent.kz">www.keyent.kz</a>
      </div>
    </section>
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
          <span>© Key Entertainment · www.keyent.kz</span>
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
        <Mission />
        <BusinessLines />
        <Stats />
        <Packages />
        <Releases />
        <Contacts />
      </main>
      <SiteFooter />
    </div>
  );
}

Object.assign(window, { Site, SiteHeader, Hero, WhoWeAre, Mission, BusinessLines, Stats, Packages, Releases, Contacts, SiteFooter });
