import styles from './Simple.module.css'

export default function Contato(){
  return (
    <section className={styles.wrapper}>
      <h1>Contato</h1>
      <p>Fale com a ConnectFlight. Responderemos em até 1 dia útil.</p>
      <form className={styles.form} onSubmit={(e)=>e.preventDefault()}>
        <label>Nome<input type="text" placeholder="Seu nome" required/></label>
        <label>E-mail<input type="email" placeholder="voce@exemplo.com" required/></label>
        <label>Mensagem<textarea rows="4" placeholder="Como podemos ajudar?"/></label>
        <button type="submit">Enviar</button>
      </form>
    </section>
  )
}
