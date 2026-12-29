import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Chambre from './pages/Chambre'
import Accueil from './pages/Accueil'
import Documents from './pages/Documents'
import Explorateur from './pages/Explorateur'
import About from './pages/About'
import Competences from './pages/Competences'
import CompetenceDetail from './pages/CompetenceDetail'
import Evolution from './pages/Evolution'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route index element={<Chambre />} />
      <Route element={<Layout />}>
        <Route path="accueil" element={<Accueil />} />
        <Route path="documents" element={<Documents />} />
        <Route path="a-propos" element={<About />} />
        <Route path="competences" element={<Competences />} />
        <Route path="competences/:id" element={<CompetenceDetail />} />
        <Route path="realisations" element={<Explorateur />} />
        <Route path="realisations/:slug" element={<Explorateur />} />
        <Route path="evolution" element={<Evolution />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
