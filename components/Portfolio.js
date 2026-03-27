import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import styles from './Portfolio.module.css';

// ─── Lightbox Component ──────────────────────────────────────────
function Lightbox({ look, onClose }) {
  const [idx, setIdx] = useState(0);

  const prev = useCallback(() => setIdx((i) => (i - 1 + look.images.length) % look.images.length), [look]);
  const next = useCallback(() => setIdx((i) => (i + 1) % look.images.length), [look]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape')     onClose();
    };
    window.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [prev, next, onClose]);

  // Touch/swipe support
  const touchStart = useRef(null);
  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd   = (e) => {
    if (!touchStart.current) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { diff > 0 ? next() : prev(); }
    touchStart.current = null;
  };

  return (
    <div className="lightbox-overlay" onClick={onClose} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
        {/* Close */}
        <button className={styles.lbClose} onClick={onClose} aria-label="Close">✕</button>

        {/* Image */}
        <div className={styles.lbImageWrap}>
          <img
            src={look.images[idx]}
            alt={`${look.title} — ${idx + 1}`}
            className={styles.lbImage}
          />
        </div>

        {/* Controls */}
        {look.images.length > 1 && (
          <>
            <button className={`${styles.lbArrow} ${styles.lbPrev}`} onClick={prev} aria-label="Previous">‹</button>
            <button className={`${styles.lbArrow} ${styles.lbNext}`} onClick={next} aria-label="Next">›</button>
          </>
        )}

        {/* Footer */}
        <div className={styles.lbFooter}>
          <p className={styles.lbTitle}>{look.title}</p>
          <div className={styles.lbDots}>
            {look.images.map((_, i) => (
              <button
                key={i}
                className={`${styles.lbDot} ${i === idx ? styles.lbDotActive : ''}`}
                onClick={() => setIdx(i)}
                aria-label={`Photo ${i + 1}`}
              />
            ))}
          </div>
          <span className={styles.lbCounter}>{idx + 1} / {look.images.length}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Portfolio Card ──────────────────────────────────────────────
function LookCard({ look, onClick }) {
  return (
    <div className={styles.card} onClick={() => onClick(look)}>
      <div className={styles.imgWrap}>
        <img
          src={look.images[0]}
          alt={look.title}
          className={styles.cardImg}
          loading="lazy"
        />
        {look.images.length > 1 && (
          <span className={styles.countBadge}>+{look.images.length}</span>
        )}
        <div className={styles.overlay}>
          <span className={styles.viewBtn}>View Look ↗</span>
        </div>
      </div>
      <div className={styles.cardBody}>
        <h4 className={styles.cardTitle}>{look.title}</h4>
        {look.date && <p className={styles.cardDate}>{look.date}</p>}
      </div>
    </div>
  );
}

// ─── Portfolio Section ───────────────────────────────────────────
export default function Portfolio({ looks = [] }) {
  const [tab, setTab] = useState('makeup');
  const [activeLook, setActiveLook] = useState(null);
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  // Demo looks shown when no real data
  const demoLooks = {
    makeup: [
      { _id: 'd1', title: 'Bridal Lehenga Look', date: 'June 2025', images: ['https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80', 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=80'] },
      { _id: 'd2', title: 'South Indian Haldi', date: 'July 2025', images: ['https://images.unsplash.com/photo-1617470702892-8f5e4f5d1e29?w=600&q=80'] },
      { _id: 'd3', title: 'Sangeet Glam Look', date: 'Aug 2025', images: ['https://images.unsplash.com/photo-1597983073493-88cd39a45d8c?w=600&q=80', 'https://images.unsplash.com/photo-1631730486784-74757276c2e3?w=600&q=80', 'https://images.unsplash.com/photo-1614251055880-ee96e4803393?w=600&q=80'] },
      { _id: 'd4', title: 'Reception Night Look', date: 'Sept 2025', images: ['https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600&q=80'] },
    ],
    hairdo: [
      { _id: 'd5', title: 'Bridal Bun with Jasmine', date: 'May 2025', images: ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80', 'https://images.unsplash.com/photo-1594467052696-e29be9c5b33f?w=600&q=80'] },
      { _id: 'd6', title: 'Loose Curls Look', date: 'June 2025', images: ['https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80'] },
      { _id: 'd7', title: 'Half-Up Braided Style', date: 'July 2025', images: ['https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&q=80'] },
    ],
  };

  // Merge real looks with demo if empty
  const makeupLooks = looks.filter(l => l.category === 'makeup').length > 0
    ? looks.filter(l => l.category === 'makeup')
    : demoLooks.makeup;

  const hairdoLooks = looks.filter(l => l.category === 'hairdo').length > 0
    ? looks.filter(l => l.category === 'hairdo')
    : demoLooks.hairdo;

  const displayed = tab === 'makeup' ? makeupLooks : hairdoLooks;

  return (
    <section id="portfolio" className={styles.section} ref={ref}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.label}>My Work</p>
          <h2 className="section-title">Portfolio</h2>
          <div className="section-divider" style={{ margin: '0 auto 16px' }} />
          <p className={styles.subtitle}>
            Every look tells a story. Here are some of my favourite transformations.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${tab === 'makeup' ? styles.tabActive : ''}`}
            onClick={() => setTab('makeup')}
          >
            💄 Makeup
          </button>
          <button
            className={`${styles.tab} ${tab === 'hairdo' ? styles.tabActive : ''}`}
            onClick={() => setTab('hairdo')}
          >
            💇 Hairdo
          </button>
        </div>

        {/* Grid */}
        <div className={`${styles.grid} ${visible ? styles.visible : ''}`}>
          {displayed.map((look, i) => (
            <div key={look._id} style={{ animationDelay: `${i * 0.08}s` }}>
              <LookCard look={look} onClick={setActiveLook} />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeLook && (
        <Lightbox look={activeLook} onClose={() => setActiveLook(null)} />
      )}
    </section>
  );
}
