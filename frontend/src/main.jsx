import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // router import
import 'bootstrap/dist/css/bootstrap.min.css' // bootstrap import
import 'bootstrap/dist/js/bootstrap.bundle.min.js' // bootstrap JS import (incluye Popper)
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
