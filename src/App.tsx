import { lazy } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Writing from './pages/Writing'
import Reading from './pages/Reading'
import Gallery from './pages/Gallery'
import NotFound from './pages/NotFound'
import { useSeo } from './hooks/useSeo'
import { useSmoothScroll } from './hooks/useSmoothScroll'

// Code-split the markdown-rendering routes (react-markdown is heavy).
const WritingPost = lazy(() => import('./pages/WritingPost'))
const BookPost = lazy(() => import('./pages/BookPost'))

function OldBookRedirect() {
  const { slug } = useParams()
  return <Navigate to={`/reading/${slug}`} replace />
}

export default function App() {
  useSmoothScroll()
  useSeo(useLocation().pathname)

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="writing" element={<Writing />} />
        <Route path="writing/:slug" element={<WritingPost />} />
        <Route path="reading" element={<Reading />} />
        <Route path="reading/:slug" element={<BookPost />} />
        <Route path="gallery" element={<Gallery />} />
        {/* Old URLs, kept so existing links still work. */}
        <Route path="books" element={<Navigate to="/reading" replace />} />
        <Route path="books/:slug" element={<OldBookRedirect />} />
        <Route path="photos" element={<Navigate to="/gallery" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
