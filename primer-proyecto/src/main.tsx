import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { StepsApp } from './StepsApp.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StepsApp />
  </StrictMode>,
)
