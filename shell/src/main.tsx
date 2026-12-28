import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeModeProvider, ToastProvider } from '@flexmantra/ui-theme'
import App from './App.tsx'
import { Provider } from 'react-redux'
import { store } from '@flexmantra/store'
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
