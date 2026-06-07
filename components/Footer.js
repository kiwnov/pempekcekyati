import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <div className={styles.left}>
          <span className={styles.brand}>Cek Yati</span>
          <span className={styles.tagline}>Pempek Palembang · Sejak 2018</span>
        </div>

        <nav className={styles.links}>
          <a href="#beranda">Beranda</a>
          <a href="#menu">Menu</a>
          <a href="#tentang">Tentang</a>
          <a href="#kontak">Kontak</a>
        </nav>

        <span className={styles.copy}>© {new Date().getFullYear()} Pempek Cek Yati</span>
      </div>
    </footer>
  );
}
