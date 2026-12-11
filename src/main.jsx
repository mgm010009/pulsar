import { createRoot } from 'react-dom/client';
import '@fontsource-variable/sora';
import '@fontsource-variable/onest';
import '@fontsource-variable/jetbrains-mono';
import './styles/base.css';
import './styles/zonas.css';
import { App } from './App.jsx';
import { abrir, guardarAhora } from './data/store.js';
import { Avisos } from './ui/base.jsx';

abrir();
// Pide al navegador que no borre los datos si al móvil le falta espacio.
navigator.storage?.persist?.().catch(() => {});
addEventListener('pagehide', guardarAhora);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') guardarAhora(); });
createRoot(document.getElementById('root')).render(<Avisos><App /></Avisos>);
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
