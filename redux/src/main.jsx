import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import { NewsProvider } from './context/NewContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NewsProvider>

  <App />
    </NewsProvider>
  
  </StrictMode>,
)
