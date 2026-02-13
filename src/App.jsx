import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import OmPakkenePage from './pages/OmPakkenePage'
import ProsessPage from './pages/ProsessPage'
import FaqPage from './pages/FaqPage'
import EksemplerPage from './pages/EksemplerPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/om-pakkene" element={<OmPakkenePage />} />
        <Route path="/prosess" element={<ProsessPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/eksempler" element={<EksemplerPage />} />
      </Route>
    </Routes>
  )
}

export default App
