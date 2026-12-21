import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const container = document.getElementById('root')!;
const currentRoute =
  (window.location.pathname.replace(/\/+$/, '') || '/') === '/about' ? 'about' : 'home';
const prerenderedRoute = document.documentElement.dataset.prerenderedRoute;
const canHydrate =
  document.documentElement.dataset.prerendered === 'true' &&
  prerenderedRoute === currentRoute &&
  container.hasChildNodes();

if (canHydrate) {
  hydrateRoot(container, <App initialRoute={currentRoute} isPrerendered />);
} else {
  createRoot(container).render(<App />);
}
