import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/syncopate/latin-700.css'
import '@fontsource/fira-sans/latin-400.css'
import '@fontsource/fira-sans/latin-600.css'
import '@fontsource/fira-sans/latin-800.css'
import './index.css'
import App from './App.jsx'
import './carbon-fiber.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)