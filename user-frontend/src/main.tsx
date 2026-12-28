import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from '@flexmantra/store'
import { ThemeModeProvider, ToastProvider } from '@flexmantra/ui-theme'
import App from './App.tsx'

createRoot(document.getElementById('app')!).render(
  <Provider store={store}>
    <BrowserRouter>
      <ThemeModeProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </ThemeModeProvider>
    </BrowserRouter>
  </Provider>,
)
