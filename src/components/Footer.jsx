import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.links}>
        <Link to="/destinos">Destinos</Link>
        <Link to="/ofertas">Ofertas</Link>
        <Link to="/contato">Contato</Link>
      </div>
      <svg
        className={styles.wave}
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 120 C 240 168 480 64 720 120 C 980 176 1200 112 1440 148 L1440 176 L0 176 Z" />
      </svg>
    </footer>
  );
}
