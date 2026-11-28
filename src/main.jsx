import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
// Like the jar label: a Naskh for the Arabic, spaced serif capitals for the Latin name.
// Alexandria for prices and buttons (clear figures on phones).
import '@fontsource/noto-naskh-arabic/arabic-400.css';
import '@fontsource/noto-naskh-arabic/arabic-600.css';
import '@fontsource/noto-naskh-arabic/arabic-700.css';
import '@fontsource/cinzel/latin-500.css';
import '@fontsource/alexandria/arabic-600.css';
import '@fontsource/alexandria/latin-600.css';
import '@fontsource/alexandria/latin-800.css';
import './palettes.css';
import './styles.css';
import App from './App.jsx';

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The production build is prerendered (scripts/prerender.mjs); the dev server is not.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
