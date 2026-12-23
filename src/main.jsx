import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './site-refresh.css'
import './home-editorial.css'
import './home-film-plates.css'
import './site-wide-editorial.css'
import './utiliq-page.css'
import './alita-page.css'
import './premium-product-pages.css'
import './lisa-page.css'
import './blog-page.css'
import './site-fixes.css'
import App from './app/app.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
