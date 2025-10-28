import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Destinos from './pages/Destinos.jsx'
import Ofertas from './pages/Ofertas.jsx'
import Contato from './pages/Contato.jsx'
import Footer from './components/Footer.jsx'

export default function App(){
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/destinos" element={<Destinos/>} />
        <Route path="/ofertas" element={<Ofertas/>} />
        <Route path="/contato" element={<Contato/>} />
      </Routes>
      <Footer/>
    </div>
  )
}
