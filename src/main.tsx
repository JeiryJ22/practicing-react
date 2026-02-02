import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Operators } from './excercises/Operators'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Operators></Operators>
  </StrictMode>,
)
