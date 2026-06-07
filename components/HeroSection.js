'use client';

import Image from 'next/image';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const scrollToMenu = (e) => {
    e.preventDefault();
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="beranda" className={styles.hero}>
      <div className={styles.heroBg}>
        <Image
          src="/pempek-kapal-selam.png"
          alt="Pempek Cek Yati"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.overlay}></div>
      </div>

      <div className={`container ${styles.heroContent}`}>
        <p className={styles.tagline}>Sejak 2018 · Palembang</p>

        <h1 className={styles.title}>
          Pempek <em>Cek Yati</em>
        </h1>

        <p className={styles.subtitle}>
          Cita rasa otentik pempek Palembang dengan resep turun temurun
          dan cuko rahasia keluarga.
        </p>

        <div className={styles.actions}>
          <a href="#menu" className="btn btn-primary" onClick={scrollToMenu}>
            Lihat Menu
          </a>
          <a
            href="https://wa.me/+6282186225300"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Hubungi Kami
          </a>
        </div>
      </div>

      <div className={styles.scrollHint}>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}
