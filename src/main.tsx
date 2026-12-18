import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from './hooks/useTheme.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
)

// Hydrate only when the HTML was prerendered for this URL. The dev server and
// the 404 page start from scratch.
const path = window.location.pathname.replace(/\/+$/, '') || '/'
if (root.dataset.path === path) hydrateRoot(root, app)
else createRoot(root).render(app)
