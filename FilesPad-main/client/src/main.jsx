import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.jsx';

const rootEl = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (rootEl.dataset.prerendered === 'true' && window.location.pathname === '/') {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
