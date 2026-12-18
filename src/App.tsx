import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Competences from './pages/Competences'
import CompetenceDetail from './pages/CompetenceDetail'
import Realisations from './pages/Realisations'
import RealisationDetail from './pages/RealisationDetail'
import Gimeole from './pages/Gimeole'
import Autoevaluation from './pages/Autoevaluation'
import Evolution from './pages/Evolution'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="a-propos" element={<About />} />
        <Route path="competences" element={<Competences />} />
        <Route path="competences/:id" element={<CompetenceDetail />} />
        <Route path="realisations" element={<Realisations />} />
        <Route path="realisations/:slug" element={<RealisationDetail />} />
        <Route path="projet-gimeole" element={<Gimeole />} />
        <Route path="autoevaluation" element={<Autoevaluation />} />
        <Route path="evolution" element={<Evolution />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
