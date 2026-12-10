import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/montserrat/wght.css'
import '@fontsource-variable/montserrat/wght-italic.css'
import './styles/global.css'
import { PrefsProvider } from './context/Prefs'
import App from './App'

const app = (
  <StrictMode>
    <BrowserRouter>
      <PrefsProvider>
        <App />
      </PrefsProvider>
    </BrowserRouter>
  </StrictMode>
)

const root = document.getElementById('root')!
// Built pages arrive prerendered (scripts/prerender.mjs): hydrate them.
// In `npm run dev` the root is empty: render from scratch.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
