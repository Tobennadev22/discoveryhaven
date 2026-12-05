import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Decorative learning-icons pattern for the charcoal sections
// (class: dh-background-icons).
import './styles/background/dh-background.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
