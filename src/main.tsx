import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initScreenAdaptationEngine } from './utils/screenAdapter';

// Initialize responsive hardware & screen dimension intelligence engine
if (typeof window !== 'undefined') {
  initScreenAdaptationEngine();
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);


