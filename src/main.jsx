import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
// Alexandria: the Arabic (and the figures). Cinzel only for the Latin name, as on the label.
import '@fontsource/alexandria/arabic-400.css';
import '@fontsource/alexandria/arabic-600.css';
import '@fontsource/alexandria/arabic-800.css';
import '@fontsource/alexandria/latin-400.css';
import '@fontsource/alexandria/latin-600.css';
import '@fontsource/alexandria/latin-800.css';
import '@fontsource/cinzel/latin-500.css';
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
