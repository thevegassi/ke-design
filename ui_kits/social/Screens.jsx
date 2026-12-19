const { useState } = React;
const { Logo, Tag, Icon } = window.KeyEntertainmentDesignSystem_27049e;

const IMG = '../../assets/images/photo-placeholder.svg';
const PORTRAIT = '../../assets/images/photo-placeholder.svg';

// Posts, stories and thumbnails live in Posts.jsx (SOCIAL_POSTS, SOCIAL_STORIES).
/* The icon-badge post: one glyph blown up inside a ring, exactly as the file draws it. */
function IconPost({ icon, background, ring, scale = 1 }) {
  return (
    <div style={{ width: 1080 * scale, height: 1080 * scale, flexShrink: 0 }}>
      <div style={{ width: 1080, height: 1080, background, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 60, top: 60, width: 960, height: 960, borderRadius: 960, background: ring, boxShadow: '0 0 0 60px rgb(0,0,0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={640} style={{ color: 'var(--ke-black)' }} />
        </div>
      </div>
    </div>
  );
}

function Post({ p, scale }) {
  const C = p.C;
  return <C scale={scale} />;
}

function ProfileHeader({ onOpenStories }) {
  return (
    <div style={{ display: 'flex', gap: 28, alignItems: 'center', padding: '0 0 24px' }}>
      <button onClick={onOpenStories} title="Open stories" style={{ width: 116, height: 116, borderRadius: '50%', border: 'none', padding: 4, background: 'linear-gradient(135deg,var(--ke-lime),var(--ke-oxford-blue))', cursor: 'pointer', flexShrink: 0 }}>
        <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'var(--ke-oxford-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Logo variant="mark" height={54} color="var(--ke-lime)" />
        </div>
      </button>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--ke-oxford-blue)' }}>account</span>
          <Tag size={11}>label</Tag>
        </div>
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--ke-ink)', maxWidth: 380, lineHeight: 1.4 }}>
          Key Entertainment — full-cycle independent music label. Distribution at 0%. Booking. Records.
        </span>
        <a href="#top" style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-body)', fontSize: 14 }}>www.site.kz</a>
        <div style={{ display: 'flex', gap: 24, marginTop: 4, textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontSize: 13, color: 'var(--text-muted)' }}>
          <span><b style={{ color: 'var(--ke-oxford-blue)' }}>132</b> posts</span>
          <span><b style={{ color: 'var(--ke-oxford-blue)' }}>18.4k</b> followers</span>
          <span><b style={{ color: 'var(--ke-oxford-blue)' }}>41</b> artists</span>
        </div>
      </div>
    </div>
  );
}

function FeedGrid({ onSelect, onOpenStories }) {
  return (
    <div>
      <ProfileHeader onOpenStories={onOpenStories} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
        {window.SOCIAL_POSTS.map((p, i) => (
          <button key={i} onClick={() => onSelect(i)} style={{ padding: 0, border: 'none', background: 'none', cursor: 'pointer', lineHeight: 0, transition: 'opacity var(--dur-base) var(--ease-standard)' }}
            onMouseEnter={e => e.currentTarget.style.opacity = 0.82} onMouseLeave={e => e.currentTarget.style.opacity = 1}>
            <Post p={p} scale={0.2} />
          </button>
        ))}
      </div>
    </div>
  );
}

function PostDetail({ index, onBack }) {
  const p = window.SOCIAL_POSTS[index];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <button onClick={onBack} style={btn}>← back to feed</button>
      <Post p={p} scale={0.62} />
      <div style={{ maxWidth: 670, textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.45, color: 'var(--ke-ink)' }}>
        <b style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)' }}>{p.name}</b> — {p.note}
      </div>
    </div>
  );
}

function StoryPlayer({ onBack }) {
  const [i, setI] = useState(0);
  const list = window.SOCIAL_STORIES;
  const S = list[i].C;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
      <button onClick={onBack} style={btn}>← back to feed</button>
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative' }}>
          <S scale={0.32} />
          <div style={{ position: 'absolute', top: 10, left: 10, right: 10, display: 'flex', gap: 4 }}>
            {list.map((_, k) => <div key={k} style={{ flex: 1, height: 3, borderRadius: 999, background: k <= i ? 'var(--ke-white)' : 'rgba(255,255,255,.35)' }} />)}
          </div>
          <button onClick={() => setI(Math.max(0, i - 1))} style={{ ...tapZone, left: 0 }} aria-label="Previous" />
          <button onClick={() => setI(Math.min(list.length - 1, i + 1))} style={{ ...tapZone, right: 0 }} aria-label="Next" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <StoryAnnouncement scale={0.3} />
          <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontSize: 12, color: 'var(--text-muted)' }}>Announcement carousel · sticker stack</span>
        </div>
      </div>
      <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontSize: 12, color: 'var(--text-muted)' }}>{list[i].name} · tap the left / right half to move through the set · {i + 1} of {list.length}</span>
    </div>
  );
}

function ThumbnailSet() {
  const thumbs = [['Backstage · lime bar on B&W', ThumbBackstage], ['Interview · white bar on navy-deep, cut-out', ThumbInterview]];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {thumbs.map(([label, T]) => (
        <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <T scale={0.5} />
          <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontSize: 13, color: 'var(--text-muted)' }}>{label} · 1280 × 720</span>
        </div>
      ))}
    </div>
  );
}

function Banner() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ width: 700, height: 394, overflow: 'hidden' }}>
        <div style={{ width: 2560, height: 1440, transform: 'scale(0.2734)', transformOrigin: 'top left', background: 'var(--surface-deck)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src="../../assets/patterns/pattern-deck-tile-lime.svg" alt="" style={{ position: 'absolute', left: 0, top: 0, width: '100%', opacity: 0.18 }} />
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 60 }}>
            <Logo height={230} color="var(--ke-white)" />
            <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-deck)', fontWeight: 300, fontSize: 96, letterSpacing: '-0.05em', color: 'var(--ke-lime)' }}>your partner in the world of music</span>
          </div>
        </div>
      </div>
      <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontSize: 12, color: 'var(--text-muted)' }}>Channel banner · 2560 × 1440 · safe area centred</span>
    </div>
  );
}

const btn = { textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 600, color: 'var(--ke-oxford-blue)', background: 'none', border: 'none', padding: 0, cursor: 'pointer', alignSelf: 'flex-start' };
const tapZone = { position: 'absolute', top: 0, bottom: 0, width: '50%', background: 'transparent', border: 'none', cursor: 'pointer' };

Object.assign(window, { Post, IconPost, FeedGrid, PostDetail, StoryPlayer, ThumbnailSet, Banner });
