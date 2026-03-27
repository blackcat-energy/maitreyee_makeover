import { useRef, useEffect, useState } from 'react';
import styles from './Services.module.css';

const services = [
  {
    icon: '💍',
    title: 'Bridal Makeup',
    desc: 'Complete bridal transformation — from flawless foundation to the perfect dupatta drape. We make sure you look timeless on your most special day.',
    tags: ['Full Bridal', 'Reception', 'Engagement'],
  },
  {
    icon: '🌸',
    title: 'Party & Occasion',
    desc: 'Sangeet, Mehndi, Cocktail or casual gatherings — fresh, vivid looks that keep you glowing through every celebration.',
    tags: ['Sangeet', 'Mehndi', 'Cocktail'],
  },
  {
    icon: '✂️',
    title: 'Hairdo & Styling',
    desc: 'Braids, buns, waves or curls — every hairstyle crafted to complement your look and last through the event.',
    tags: ['Bridal Updo', 'Curls', 'Braids'],
  },
  {
    icon: '🌿',
    title: 'Skincare & Facials',
    desc: 'Pre-bridal and regular facial treatments that nurture your skin, giving you a radiant base before every makeover.',
    tags: ['Pre-Bridal', 'Clean-Up', 'Glow Facial'],
  },
  {
    icon: '💇',
    title: 'Hair Treatments',
    desc: 'Smoothening, conditioning, and spa treatments tailored for healthy, lustrous hair that shines naturally.',
    tags: ['Smoothening', 'Spa', 'Conditioning'],
  },
  {
    icon: '✨',
    title: 'Personal Styling',
    desc: 'One-on-one beauty consultation to understand your features, skin tone, and personal style for a look uniquely yours.',
    tags: ['Consultation', 'Colour Analysis', 'Wardrobe'],
  },
];

export default function Services() {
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

  return (
    <section id="services" className={styles.section} ref={ref}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.label}>What I Offer</p>
          <h2 className="section-title">Services</h2>
          <div className="section-divider" style={{ margin: '0 auto 16px' }} />
          <p className={styles.subtitle}>
            Every service is delivered with the warmth of a loved one and the precision of a professional.
          </p>
        </div>

        <div className={`${styles.grid} ${visible ? styles.visible : ''}`}>
          {services.map((s, i) => (
            <div
              key={s.title}
              className={styles.card}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={styles.icon}>{s.icon}</div>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardDesc}>{s.desc}</p>
              <div className={styles.tags}>
                {s.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
