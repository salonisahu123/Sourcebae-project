
import { createRoot } from 'react-dom/client';
import './index.css'
import { BrowserRouter } from 'react-router'
import AppRouter from './routes/AppRouter.jsx'
import { Provider } from 'react-redux'
import { store } from './store/Store.jsx'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  </Provider>
)

