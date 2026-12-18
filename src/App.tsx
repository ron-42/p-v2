import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Writing from './pages/Writing'
import Reading from './pages/Reading'
import Gallery from './pages/Gallery'
import NotFound from './pages/NotFound'
import { lazyPage } from './lib/lazyPage'
import { useSeo } from './hooks/useSeo'
import { useSmoothScroll } from './hooks/useSmoothScroll'

// Code-split the markdown-rendering routes (react-markdown is heavy).
const writingPost = lazyPage(() => import('./pages/WritingPost'))
const bookPost = lazyPage(() => import('./pages/BookPost'))

function OldBookRedirect() {
  const { slug } = useParams()
  return <Navigate to={`/reading/${slug}`} replace />
}

export default function App() {
  useSmoothScroll()
  useSeo(useLocation().pathname)

  // Fetch the split pages once the first one has settled, so opening a post or
  // a book doesn't wait on the network.
  useEffect(() => {
    const timer = setTimeout(() => {
      writingPost.preload()
      bookPost.preload()
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="writing" element={<Writing />} />
        <Route path="writing/:slug" element={<writingPost.Page />} />
        <Route path="reading" element={<Reading />} />
        <Route path="reading/:slug" element={<bookPost.Page />} />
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
