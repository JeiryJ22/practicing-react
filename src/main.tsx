import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PriceCalculator } from './excercises/2.PriceCalculator'
// import { Operators } from './excercises/Operators'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <Operators></Operators> */}
    <PriceCalculator></PriceCalculator>
  </StrictMode>,
)
