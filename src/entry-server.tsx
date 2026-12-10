/** Entry used only at build time by scripts/prerender.mjs to render each route to HTML. */
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { PrefsProvider } from './context/Prefs'
import App from './App'

export { headFor, LANGS, PATHS, SITE_URL } from './routes'

export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <PrefsProvider>
          <App />
        </PrefsProvider>
      </StaticRouter>
    </StrictMode>,
  )
  // prerender() waits for the lazy case-study page, unlike renderToString.
  return new Response(prelude).text()
}
