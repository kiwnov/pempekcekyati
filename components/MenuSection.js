'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './MenuSection.module.css';

const categories = ['Semua', 'Pempek', 'Sup', 'Paket'];

const menuItems = [
  {
    name: 'Pempek Kapal Selam',
    description: 'Pempek isi telur ayam utuh, berukuran besar dan mengenyangkan.',
    price: 'Rp 15.000',
    category: 'Pempek',
    image: '/pempek-kapal-selam.png',
    tag: 'Favorit',
  },
  {
    name: 'Pempek Lenjer',
    description: 'Berbentuk panjang silinder dengan tekstur kenyal yang sempurna.',
    price: 'Rp 8.000',
    category: 'Pempek',
    image: '/pempek-varieties.png',
  },
  {
    name: 'Pempek Adaan',
    description: 'Bulat goreng dengan campuran bumbu rempah yang kaya rasa.',
    price: 'Rp 5.000',
    category: 'Pempek',
    image: '/pempek-varieties.png',
  },
  {
    name: 'Pempek Kulit',
    description: 'Dari kulit ikan pilihan, krispy di luar dan lembut di dalam.',
    price: 'Rp 10.000',
    category: 'Pempek',
    image: '/pempek-varieties.png',
  },
  {
    name: 'Pempek Keriting',
    description: 'Bentuk keriting digoreng kering sempurna. Cocok untuk camilan.',
    price: 'Rp 10.000',
    category: 'Pempek',
    image: '/pempek-varieties.png',
  },
  {
    name: 'Tekwan',
    description: 'Sup bola ikan dengan jamur, udang, dan soun dalam kaldu gurih.',
    price: 'Rp 10.000',
    category: 'Sup',
    image: '/tekwan.png',
    tag: 'Populer',
  },
  {
    name: 'Model Ikan',
    description: 'Pempek ikan disajikan dengan kuah kaldu gurih dan mie kuning.',
    price: 'Rp 18.000',
    category: 'Sup',
    image: '/tekwan.png',
  },
  {
    name: 'Paket Cek Yati',
    description: 'Kapal selam, 2 lenjer, 2 adaan, tekwan, dan cuko spesial.',
    price: 'Rp 100.000',
    category: 'Paket',
    image: '/pempek-kapal-selam.png',
    tag: 'Hemat',
  },
];

export default function MenuSection() {
  const [active, setActive] = useState('Semua');

  const filtered = active === 'Semua'
    ? menuItems
    : menuItems.filter(item => item.category === active);

  return (
    <section id="menu" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Menu</span>
          <h2 className="section-title">Pilihan Hidangan</h2>
          <p className="section-subtitle">
            Dibuat segar setiap hari dengan bahan pilihan.
          </p>
        </div>

        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${active === cat ? styles.active : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((item) => (
            <div key={item.name} className={styles.card}>
              <div className={styles.cardImage}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectFit: 'cover' }}
                />
                {item.tag && <span className={styles.tag}>{item.tag}</span>}
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <h3 className={styles.cardName}>{item.name}</h3>
                  <span className={styles.cardPrice}>{item.price}</span>
                </div>
                <p className={styles.cardDesc}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
