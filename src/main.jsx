import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Shopcontext from './Components/Shopcontext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Shopcontext>
<App />
  </Shopcontext>
  </BrowserRouter>
)
