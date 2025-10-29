import styles from "./Home.module.css";
import hero from "../assets/hero.png";

export default function Home() {
  return (
    <main className={styles.hero}>
      <figure className={styles.art}>
        <img
          src={hero}
          alt="Mulher posicionando marcadores de localização no globo"
        />
      </figure>

      <h1 className={styles.title}>
        O seu próximo <span className={styles.accent}>destino</span> pode estar
        aqui...
      </h1>

      <p className={styles.lead}>
        Aqui você encontra uma seleção de <strong>pacotes completos</strong>{" "}
        para as suas férias!
      </p>

      <p className={styles.copy}>
        No <strong>ConnectFlight</strong> você encontra pacotes de viagens
        nacionais e internacionais que incluem: passagens aéreas, hotéis, café
        da manhã, e até seguro viagem com{" "}
        <strong className={styles.accentStrong}>preços arrasadores</strong>!
      </p>

      <p className={styles.muted}>
        Se você ainda não tem um destino definido, confira nossa seção de
        ofertas.
      </p>
    </main>
  );
}
