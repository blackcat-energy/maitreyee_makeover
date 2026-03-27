import { useState, useRef, useEffect } from 'react';
import styles from './Connect.module.css';

export default function Connect() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });
  const [sent, setSent] = useState(false);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    // Compose WhatsApp message
    const msg = encodeURIComponent(
      `Hi Seema ji! 🌸\n\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nMessage: ${form.message}`
    );
    // Replace 91XXXXXXXXXX with real WhatsApp number
    window.open(`https://wa.me/919826020164?text=${msg}`, '_blank');
    setSent(true);
  };

  return (
    <section id="connect" className={styles.section} ref={ref}>
      <div className={`container ${styles.inner} ${visible ? styles.visible : ''}`}>

        {/* Info Side */}
        <div className={styles.infoSide}>
          <p className={styles.label}>Get in Touch</p>
          <h2 className="section-title">Let&apos;s Create<br/>Your Look</h2>
          <div className="section-divider" />

          <p className={styles.intro}>
            Ready to transform? Reach out and let&apos;s plan your perfect look together.
            From bridal preparations to a quick party glam — every booking gets my full attention.
          </p>

          <div className={styles.contactItems}>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📍</span>
              <div>
                <strong>Location</strong>
                <p>Indore, India<br /><small>Home visits/Destination visits available on request</small></p>
              </div>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📱</span>
              <div>
                <strong>Timing</strong>
                <p>Mon–Sat, 9am – 7pm <br/> </p>
              </div>
            </div>
            <div className={styles.contactItem}>
  <span className={styles.contactIcon}>📸</span>
  <div>
    <strong>Follow my work</strong>
    <p>
      <a
        href="https://www.instagram.com/maitreyeemakeover_by_seema.6"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.socialLink}
      >
        Instagram
      </a>
       {' • '}
  <a href="https://www.facebook.com/seema.sikdaar.majumdar.24/" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
    Facebook
  </a><br/>
  <small>DM for bookings too!</small>
</p>
  </div>
</div>
          </div>
        </div>

        {/* Form Side */}
        <div className={styles.formSide}>
          {!sent ? (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label>Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Phone / WhatsApp</label>
                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Service Interested In</label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  required
                >
                  <option value="">Select a service…</option>
                  <option>Bridal Makeup</option>
                  <option>Party / Occasion Makeup</option>
                  <option>Hairdo & Styling</option>
                  <option>Skincare & Facials</option>
                  <option>Hair Treatments</option>
                  <option>Personal Styling Consultation</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Message (Optional)</label>
                <textarea
                  placeholder="Tell me about your event, date, or any special requests…"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Send via WhatsApp 💬
              </button>

              <p className={styles.formNote}>
                * Clicking will open WhatsApp with your message pre-filled.
              </p>
            </form>
          ) : (
            <div className={styles.thankYou}>
              <span>🌸</span>
              <h3>Thank You, {form.name}!</h3>
              <p>WhatsApp opened with your message. I&apos;ll respond shortly!</p>
              <button className="btn-outline" onClick={() => setSent(false)}>
                Send Another
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
