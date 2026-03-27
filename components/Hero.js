import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Dark overlay so text stays readable over any photo */}
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.content}>
        <h1 className={styles.name}>Seema Majumdar</h1>
        <p className={styles.tagline}>Curating beauty that feels authentically you</p>
      </div>
    </section>
  );
}
