import { useMemo, useState } from "react";
import styles from "./Destinos.module.css";

const rotasBase = [
  // NACIONAIS
  {
    id: 1,
    de: "SP",
    para: "Recife",
    tipo: "nacional",
    regiao: "Nordeste",
    noites: 5,
    precoDesde: 1899,
  },
  {
    id: 2,
    de: "BH",
    para: "Salvador",
    tipo: "nacional",
    regiao: "Nordeste",
    noites: 4,
    precoDesde: 1499,
  },
  {
    id: 3,
    de: "POA",
    para: "Rio",
    tipo: "nacional",
    regiao: "Sudeste",
    noites: 3,
    precoDesde: 999,
  },
  {
    id: 7,
    de: "SP",
    para: "Fortaleza",
    tipo: "nacional",
    regiao: "Nordeste",
    noites: 5,
    precoDesde: 1199,
  },
  {
    id: 8,
    de: "SP",
    para: "Florianópolis",
    tipo: "nacional",
    regiao: "Sul",
    noites: 4,
    precoDesde: 1099,
  },
  {
    id: 9,
    de: "SP",
    para: "Gramado",
    tipo: "nacional",
    regiao: "Sul",
    noites: 3,
    precoDesde: 999,
  },
  {
    id: 15,
    de: "SP",
    para: "Maceió",
    tipo: "nacional",
    regiao: "Nordeste",
    noites: 5,
    precoDesde: 1199,
  },
  {
    id: 16,
    de: "Curitiba",
    para: "Foz do Iguaçu",
    tipo: "nacional",
    regiao: "Sul",
    noites: 4,
    precoDesde: 999,
  },

  // INTERNACIONAIS
  {
    id: 4,
    de: "Curitiba",
    para: "Santiago",
    tipo: "internacional",
    regiao: "América do Sul",
    noites: 6,
    precoDesde: 1799,
  },
  {
    id: 5,
    de: "SP",
    para: "Lisboa",
    tipo: "internacional",
    regiao: "Europa",
    noites: 7,
    precoDesde: 2599,
  },
  {
    id: 6,
    de: "SP",
    para: "Buenos Aires",
    tipo: "internacional",
    regiao: "América do Sul",
    noites: 4,
    precoDesde: 1299,
  },
  {
    id: 10,
    de: "SP",
    para: "Porto",
    tipo: "internacional",
    regiao: "Europa",
    noites: 6,
    precoDesde: 1999,
  },
  {
    id: 11,
    de: "SP",
    para: "Paris",
    tipo: "internacional",
    regiao: "Europa",
    noites: 7,
    precoDesde: 2999,
  },
  {
    id: 12,
    de: "SP",
    para: "Londres",
    tipo: "internacional",
    regiao: "Europa",
    noites: 6,
    precoDesde: 3199,
  },
  {
    id: 13,
    de: "SP",
    para: "Roma",
    tipo: "internacional",
    regiao: "Europa",
    noites: 7,
    precoDesde: 2799,
  },
  {
    id: 14,
    de: "SP",
    para: "Madrid",
    tipo: "internacional",
    regiao: "Europa",
    noites: 6,
    precoDesde: 2399,
  },
  {
    id: 17,
    de: "POA",
    para: "Montevidéu",
    tipo: "internacional",
    regiao: "América do Sul",
    noites: 4,
    precoDesde: 1699,
  },
  {
    id: 18,
    de: "SP",
    para: "Cancún",
    tipo: "internacional",
    regiao: "América do Norte",
    noites: 6,
    precoDesde: 3499,
  },
];

const moeda = (n) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function Destinos() {
  const [filtroTipo, setFiltroTipo] = useState("todas"); // todas | nacional | internacional
  const [filtroOrigem, setFiltroOrigem] = useState("todas"); // todas | SP | BH | POA | Curitiba...
  const [ordenar, setOrdenar] = useState("relevancia"); // relevancia | menor_preco | mais_noites
  const [q, setQ] = useState("");

  const origens = useMemo(() => {
    const set = new Set(rotasBase.map((r) => r.de));
    return ["todas", ...Array.from(set)];
  }, []);

  const rotas = useMemo(() => {
    let data = rotasBase
      .filter((r) => (filtroTipo === "todas" ? true : r.tipo === filtroTipo))
      .filter((r) => (filtroOrigem === "todas" ? true : r.de === filtroOrigem))
      .filter((r) => {
        const s = q.toLowerCase().trim();
        if (!s) return true;
        return (
          r.de.toLowerCase().includes(s) || r.para.toLowerCase().includes(s)
        );
      });

    if (ordenar === "menor_preco")
      data.sort((a, b) => a.precoDesde - b.precoDesde);
    if (ordenar === "mais_noites") data.sort((a, b) => b.noites - a.noites);
    return data;
  }, [filtroTipo, filtroOrigem, ordenar, q]);

  return (
    <section className={styles.wrapper}>
      <header className={styles.header}>
        <h1>Destinos</h1>
        <p>
          Escolha sua rota ideal — <strong>de → para</strong> — com pacotes a
          partir dos melhores preços.
        </p>
      </header>

      {/* toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.filters}>
          <button
            className={`${styles.chip} ${
              filtroTipo === "todas" ? styles.active : ""
            }`}
            onClick={() => setFiltroTipo("todas")}
          >
            Todas
          </button>
          <button
            className={`${styles.chip} ${
              filtroTipo === "nacional" ? styles.active : ""
            }`}
            onClick={() => setFiltroTipo("nacional")}
          >
            Nacionais
          </button>
          <button
            className={`${styles.chip} ${
              filtroTipo === "internacional" ? styles.active : ""
            }`}
            onClick={() => setFiltroTipo("internacional")}
          >
            Internacionais
          </button>
        </div>

        <div className={styles.right}>
          <label className={styles.search}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M21 21l-4.3-4.3M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar origem ou destino..."
            />
          </label>

          <label className={styles.sort}>
            <span>Origem</span>
            <select
              value={filtroOrigem}
              onChange={(e) => setFiltroOrigem(e.target.value)}
            >
              {origens.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.sort}>
            <span>Ordenar por</span>
            <select
              value={ordenar}
              onChange={(e) => setOrdenar(e.target.value)}
            >
              <option value="relevancia">Relevância</option>
              <option value="menor_preco">Menor preço</option>
              <option value="mais_noites">Mais noites</option>
            </select>
          </label>
        </div>
      </div>

      {/* grid */}
      <div className={styles.grid}>
        {rotas.map((r) => (
          <article key={r.id} className={styles.card}>
            {/* rota no topo, igual Ofertas */}
            <div className={styles.route}>
              <span className={styles.city}>{r.de}</span>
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
              <span className={styles.city}>{r.para}</span>
              <span className={`${styles.tag} ${styles[r.tipo]}`}>
                {r.tipo}
              </span>
            </div>

            <div className={styles.meta}>
              <span>{r.noites} noites</span>
              <span className={styles.dot} />
              <span>{r.regiao}</span>
            </div>

            <div className={styles.priceRow}>
              <span className={styles.desde}>A partir de</span>
              <span className={styles.por}>{moeda(r.precoDesde)}</span>
            </div>

            <div className={styles.actions}>
              <button className={styles.cta}>Ver detalhes</button>
              <button className={styles.ghost}>Salvar</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
