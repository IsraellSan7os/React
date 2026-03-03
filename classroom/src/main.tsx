import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { Name } from './App'
import { Area } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />,
    <Name />
    <Area />
  </StrictMode>,
)
