import styles from './Simple.module.css'

export default function Ofertas(){
  const items = [
    { rota: 'SP → Recife', off: '30% OFF' },
    { rota: 'Curitiba → Santiago', off: '25% OFF' },
    { rota: 'BH → Salvador', off: '20% OFF' },
  ]
  return (
    <section className={styles.wrapper}>
      <h1>Ofertas</h1>
      <p>Descontos imperdíveis por tempo limitado.</p>
      <ul className={styles.list}>
        {items.map(i => <li key={i.rota}><strong>{i.rota}</strong> — {i.off}</li>)}
      </ul>
    </section>
  )
}
