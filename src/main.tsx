import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

// HashRouter keeps deep links working on GitHub Pages without server rewrites.
// The single-file preview build (VITE_PREVIEW) uses MemoryRouter because it is shown inside an iframe.
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : HashRouter
const ROUTER_FUTURE = {
  v7_startTransition: true,
  v7_relativeSplatPath: true,
}

if (
  import.meta.env.MODE === 'production' &&
  'serviceWorker' in navigator &&
  (location.protocol === 'https:' || location.protocol === 'http:')
) {
  const registerSw = () => {
    const base = import.meta.env.BASE_URL
    navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => {})
  }
  if (document.readyState === 'complete') registerSw()
  else window.addEventListener('load', registerSw)
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Router future={ROUTER_FUTURE}>
      <App />
    </Router>
  </React.StrictMode>,
)