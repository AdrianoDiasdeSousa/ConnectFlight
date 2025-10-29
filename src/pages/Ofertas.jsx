import { useMemo, useState } from "react";
import styles from "./Ofertas.module.css";

const ofertasBase = [
  {
    id: 1,
    de: "SP",
    para: "Recife",
    tipo: "nacional",
    noites: 5,
    cia: "Azul",
    preco: 1899,
    precoDe: 2699,
  },
  {
    id: 2,
    de: "BH",
    para: "Salvador",
    tipo: "nacional",
    noites: 4,
    cia: "GOL",
    preco: 1499,
    precoDe: 1899,
  },
  {
    id: 3,
    de: "POA",
    para: "Rio",
    tipo: "nacional",
    noites: 3,
    cia: "LATAM",
    preco: 999,
    precoDe: 1299,
  },
  {
    id: 4,
    de: "Curitiba",
    para: "Santiago",
    tipo: "internacional",
    noites: 6,
    cia: "Sky",
    preco: 2799,
    precoDe: 3699,
  },
  {
    id: 5,
    de: "SP",
    para: "Lisboa",
    tipo: "internacional",
    noites: 7,
    cia: "TAP",
    preco: 4599,
    precoDe: 5899,
  },
  {
    id: 6,
    de: "SP",
    para: "Buenos Aires",
    tipo: "internacional",
    noites: 4,
    cia: "Aerolineas",
    preco: 1999,
    precoDe: 2699,
  },
];

function pctOff(oferta) {
  return Math.round((1 - oferta.preco / oferta.precoDe) * 100);
}
const moeda = (n) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function Ofertas() {
  const [filtro, setFiltro] = useState("todas"); // todas | nacional | internacional
  const [ordenar, setOrdenar] = useState("relevancia"); // relevancia | menor_preco | maior_desconto

  const ofertas = useMemo(() => {
    let data = ofertasBase.filter((o) =>
      filtro === "todas" ? true : o.tipo === filtro
    );
    if (ordenar === "menor_preco") data.sort((a, b) => a.preco - b.preco);
    if (ordenar === "maior_desconto")
      data.sort((a, b) => pctOff(b) - pctOff(a));
    return data;
  }, [filtro, ordenar]);

  return (
    <section className={styles.wrapper}>
      <header className={styles.header}>
        <h1>Ofertas</h1>
        <p>Descontos imperdíveis por tempo limitado.</p>
      </header>

      <div
        className={styles.toolbar}
        role="group"
        aria-label="Filtros e ordenação"
      >
        <div className={styles.filters}>
          <button
            className={`${styles.chip} ${
              filtro === "todas" ? styles.active : ""
            }`}
            onClick={() => setFiltro("todas")}
          >
            Todas
          </button>
          <button
            className={`${styles.chip} ${
              filtro === "nacional" ? styles.active : ""
            }`}
            onClick={() => setFiltro("nacional")}
          >
            Nacionais
          </button>
          <button
            className={`${styles.chip} ${
              filtro === "internacional" ? styles.active : ""
            }`}
            onClick={() => setFiltro("internacional")}
          >
            Internacionais
          </button>
        </div>

        <label className={styles.sort}>
          <span>Ordenar por</span>
          <select value={ordenar} onChange={(e) => setOrdenar(e.target.value)}>
            <option value="relevancia">Relevância</option>
            <option value="menor_preco">Menor preço</option>
            <option value="maior_desconto">Maior desconto</option>
          </select>
        </label>
      </div>

      <div className={styles.grid}>
        {ofertas.map((o) => (
          <article key={o.id} className={styles.card}>
            {/* badge de desconto */}
            <div className={styles.badge}>-{pctOff(o)}%</div>

            {/* topo com rota */}
            <div className={styles.route}>
              <span className={styles.city}>{o.de}</span>
              <svg
                className={styles.arrow}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M5 12h12l-5-5m5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              <span className={styles.city}>{o.para}</span>
            </div>

            {/* meta */}
            <div className={styles.meta}>
              <span>{o.noites} noites</span>
              <span className={styles.dot} />
              <span>{o.cia}</span>
              <span className={styles.dot} />
              <span className={`${styles.tag} ${styles[o.tipo]}`}>
                {o.tipo}
              </span>
            </div>

            {/* preços */}
            <div className={styles.priceRow}>
              <span className={styles.de}>{moeda(o.precoDe)}</span>
              <span className={styles.por}>{moeda(o.preco)}</span>
            </div>

            {/* CTA */}
            <div className={styles.actions}>
              <button className={styles.cta}>Ver oferta</button>
              <button className={styles.ghost}>Salvar</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
