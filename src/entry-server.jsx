// Build-time render of the page (scripts/prerender.mjs), so search engines and AI crawlers
// get the whole content as HTML instead of an empty <div id="root">.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { FAQ } from './content.js';
export { BRAND, SOCIAL, SITE, PLANS, JAR_KG } from './config.js';

export function render() {
  return renderToString(<App />);
}
