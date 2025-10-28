import styles from './Simple.module.css'

export default function Destinos(){
  const cities = ['Lisboa','Porto','Paris','Londres','Roma','Madrid']
  return (
    <section className={styles.wrapper}>
      <h1>Destinos</h1>
      <p>Explore nossa seleção de destinos nacionais e internacionais.</p>
      <div className={styles.grid}>
        {cities.map(c => (
          <article key={c} className={styles.card}>
            <h3>{c}</h3>
            <p>Pacotes a partir de R$ 1.199</p>
            <button>Ver detalhes</button>
          </article>
        ))}
      </div>
    </section>
  )
}
