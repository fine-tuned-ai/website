import { lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'

const Activities = lazy(() => import('./pages/Activities'))
const EpisodePage = lazy(() => import('./pages/EpisodePage'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  // Passing the location keeps the old page on screen while it animates out.
  const location = useLocation()
  return (
    <Layout>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/ep/:n" element={<EpisodePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Analytics />
    </Layout>
  )
}
