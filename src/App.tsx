import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Writing from './pages/Writing'
import Books from './pages/Books'
import Photos from './pages/Photos'
import NotFound from './pages/NotFound'
import { useSmoothScroll } from './hooks/useSmoothScroll'

// Code-split the markdown-rendering routes (react-markdown is heavy).
const WritingPost = lazy(() => import('./pages/WritingPost'))
const BookPost = lazy(() => import('./pages/BookPost'))

export default function App() {
  useSmoothScroll()

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="writing" element={<Writing />} />
        <Route path="writing/:slug" element={<WritingPost />} />
        <Route path="books" element={<Books />} />
        <Route path="books/:slug" element={<BookPost />} />
        <Route path="photos" element={<Photos />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
