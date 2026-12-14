import { lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'

const Seasons = lazy(() => import('./pages/Seasons'))
const Season = lazy(() => import('./pages/Season'))
const Episode = lazy(() => import('./pages/Episode'))
const TryIt = lazy(() => import('./pages/TryIt'))
const Cast = lazy(() => import('./pages/Cast'))
const Parents = lazy(() => import('./pages/Parents'))
const Safety = lazy(() => import('./pages/Safety'))
const About = lazy(() => import('./pages/About'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  const location = useLocation()
  return (
    <Layout>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/seasons" element={<Seasons />} />
        <Route path="/seasons/:slug" element={<Season />} />
        <Route path="/episodes/:ep" element={<Episode />} />
        <Route path="/try-it" element={<TryIt />} />
        <Route path="/cast" element={<Cast />} />
        <Route path="/parents" element={<Parents />} />
        <Route path="/safety" element={<Safety />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
