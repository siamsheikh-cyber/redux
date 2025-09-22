import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider as ReduxProvider } from 'react-redux'
import './index.css'
import App from './App.tsx'
import Store from './redux/store.tsx'
import Counter from './counter.tsx'

createRoot(document.getElementById('root')!).render(

  <StrictMode>
    <ReduxProvider store={Store}>
      <Counter />
    </ReduxProvider>
    <App />
  </StrictMode>,
)
