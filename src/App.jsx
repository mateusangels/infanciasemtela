import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Tracking from './Tracking'
import Landing from './pages/Landing'
import Obrigado from './pages/Obrigado'
import Checkout from './pages/Checkout'
import Admin from './pages/Admin'

export default function App() {
  return (
    <BrowserRouter>
      <Tracking />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/obrigado" element={<Obrigado />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  )
}
