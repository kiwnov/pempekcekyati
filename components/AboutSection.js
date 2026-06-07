'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './AboutSection.module.css';

const values = [
  { icon: '🐟', title: 'Ikan Segar', desc: 'Hanya ikan tenggiri dan belida segar berkualitas.' },
  { icon: '👩‍🍳', title: 'Resep Warisan', desc: 'Resep rahasia keluarga sejak tiga generasi.' },
  { icon: '🌿', title: 'Tanpa Pengawet', desc: 'Dibuat segar setiap hari, alami sepenuhnya.' },
  { icon: '❤️', title: 'Handmade', desc: 'Diolah dengan tangan penuh dedikasi.' },
];

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="tentang" className={`section ${styles.section}`} ref={ref}>
      <div className="container">
        <div className={`${styles.grid} ${visible ? styles.visible : ''}`}>
          <div className={styles.imageCol}>
            <div className={styles.imageWrap}>
              <Image
                src="/pempek-varieties.png"
                alt="Berbagai varian pempek"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>

          <div className={styles.textCol}>
            <span className="section-label">Tentang Kami</span>
            <h2 className={styles.title}>Warisan rasa <em>sejak 2018</em></h2>
            <p className={styles.text}>
              Berawal dari kecintaan Cek Yati pada masakan tradisional Palembang,
              perjalanan kami dimulai di sebuah pasar tradisional. Dengan modal resep
              turun temurun dan ikan segar pilihan, pempek kami kini menjadi legenda.
            </p>
            <p className={styles.text}>
              Rahasia kelezatannya terletak pada cuko yang dibuat dari gula aren asli
              Palembang dengan rempah pilihan — manis, pedas, dan asam yang seimbang sempurna.
            </p>

            <div className={styles.values}>
              {values.map((v) => (
                <div key={v.title} className={styles.value}>
                  <span className={styles.valueIcon}>{v.icon}</span>
                  <div>
                    <span className={styles.valueTitle}>{v.title}</span>
                    <span className={styles.valueDesc}>{v.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
