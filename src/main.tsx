import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource-variable/familjen-grotesk'
import '@fontsource/atkinson-hyperlegible-next/latin-400.css'
import '@fontsource/atkinson-hyperlegible-next/latin-600.css'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App'

const root = document.getElementById('root')!
const app = <BrowserRouter><App /></BrowserRouter>
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
