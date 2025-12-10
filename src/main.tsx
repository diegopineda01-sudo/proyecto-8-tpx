import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { KanbanProvider } from "./context/KanbanContext.tsx"

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error("No se encontró el elemento root en el index.html")
}

createRoot(rootElement).render(
  <StrictMode>
    <KanbanProvider>
      <App />
    </KanbanProvider>
  </StrictMode>,
)
