'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './TestimonialSection.module.css';

const testimonials = [
  {
    name: 'Rina Maharani',
    location: 'Jakarta',
    text: 'Rasanya otentik banget, seperti makan langsung di Palembang. Cuko-nya bikin ketagihan!',
  },
  {
    name: 'Ahmad Fauzi',
    location: 'Bandung',
    text: 'Kapal selam-nya luar biasa. Telurnya utuh dan adonannya kenyal sempurna. Pelanggan tetap sejak 3 tahun lalu.',
  },
  {
    name: 'Siti Nurhaliza',
    location: 'Surabaya',
    text: 'Tekwan-nya juara! Kuahnya gurih dan porsinya besar. Anak-anak juga suka banget.',
  },
  {
    name: 'Budi Santoso',
    location: 'Palembang',
    text: 'Sebagai orang Palembang asli, pempek Cek Yati memang paling mendekati rasa pempek zaman dulu.',
  },
  {
    name: 'Dewi Anggraini',
    location: 'Yogyakarta',
    text: 'Sekarang bisa pesan online, sangat memudahkan. Packagingnya juga rapi dan higienis.',
  },
];

export default function TestimonialSection() {
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((p) => (p + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  return (
    <section id="testimoni" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Testimoni</span>
          <h2 className="section-title">Kata Mereka</h2>
        </div>

        <div className={styles.carousel}>
          {testimonials.map((t, i) => (
            <blockquote
              key={i}
              className={`${styles.quote} ${i === active ? styles.active : ''}`}
            >
              <p className={styles.quoteText}>"{t.text}"</p>
              <footer className={styles.quoteAuthor}>
                <span className={styles.authorName}>{t.name}</span>
                <span className={styles.authorLocation}>{t.location}</span>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className={styles.dots}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
