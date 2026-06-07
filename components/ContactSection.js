'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Halo Pempek Cek Yati!\n\nNama: ${form.name}\nTelp: ${form.phone}\nPesan: ${form.message}`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`, '_blank');
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name: '', phone: '', message: '' }); }, 3000);
  };

  return (
    <section id="kontak" className={`section ${styles.section}`} ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Kontak</span>
          <h2 className="section-title">Hubungi Kami</h2>
          <p className="section-subtitle">Pesan langsung atau kunjungi lokasi kami.</p>
        </div>

        <div className={`${styles.grid}                                                                                                                                                        ${visible ? styles.visible : ''}`}>
          <div className={styles.info}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Alamat</span>
              <span className={styles.infoValue}>Jl. Beo Raya No. 13, Gonilan, Kartasura, Sukoharjo</span>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Telepon</span>
              <span className={styles.infoValue}>+62 821-8622-5300</span>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Jam Buka</span>
              <span className={styles.infoValue}>Setiap Hari, 08:00 — 21:00</span>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.socials}>
              {['Instagram', 'Facebook', 'TikTok'].map((s) => (
                <a key={s} href="#" className={styles.socialLink}>{s}</a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="c-name">Nama</label>
              <input
                id="c-name" type="text" required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Nama lengkap"
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="c-phone">Telepon</label>
              <input
                id="c-phone" type="tel" required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="08xx xxxx xxxx"
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="c-msg">Pesan</label>
              <textarea
                id="c-msg" rows={4} required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tulis pesan atau pesanan Anda..."
              />
            </div>
            <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={sent}>
              {sent ? '✓ Terkirim' : 'Kirim via WhatsApp'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
