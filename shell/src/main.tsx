import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeModeProvider, ToastProvider } from '@flexmantra/ui-theme'
import App from './App.tsx'

createRoot(document.getElementById('app')!).render(
  <BrowserRouter>
    <ThemeModeProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </ThemeModeProvider>
  </BrowserRouter>,
)
