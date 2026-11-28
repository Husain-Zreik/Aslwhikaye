// After `vite build` (the page) and `vite build --ssr` (the renderer): writes the rendered page
// and the structured data (JSON-LD) into dist/index.html, then removes the renderer.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const ssr = await import(new URL('../dist-ssr/entry-server.js', import.meta.url));
const { render, FAQ, BRAND, SOCIAL, SITE, PLANS, JAR_KG } = ssr;

const today = new Date().toISOString().slice(0, 10);
const org = `${SITE.url}#org`;

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': org,
      name: BRAND.name,
      alternateName: [BRAND.latin, 'Asl w Hikaye', 'Asl wa Hikaye', 'اصل وحكاية'],
      url: SITE.url,
      logo: { '@type': 'ImageObject', url: `${SITE.url}icon-512.png`, width: 512, height: 512 },
      foundingLocation: [
        { '@type': 'Place', name: 'جنوب لبنان', address: { '@type': 'PostalAddress', addressRegion: 'South Lebanon', addressCountry: 'LB' } },
        { '@type': 'Place', name: 'البقاع', address: { '@type': 'PostalAddress', addressRegion: 'Bekaa', addressCountry: 'LB' } },
      ],
      image: `${SITE.url}og.png`,
      description: 'أصل وحكاية: مونة لبنانية تقليدية من جنوب لبنان والبقاع. مكدوس بيتي محشي بالجوز والفلفل الأحمر والثوم ومغمور بالزيت.',
      slogan: BRAND.tagline,
      areaServed: { '@type': 'Country', name: 'Lebanon', alternateName: SITE.countryName },
      address: { '@type': 'PostalAddress', addressCountry: SITE.country },
      knowsAbout: ['مكدوس', 'Makdous', 'مونة', 'Lebanese mouneh'],
      sameAs: [SOCIAL.instagram, SOCIAL.facebook],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}#website`,
      url: SITE.url,
      name: BRAND.name,
      alternateName: BRAND.latin,
      inLanguage: 'ar-LB',
      publisher: { '@id': org },
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE.url}#webpage`,
      url: SITE.url,
      name: `${BRAND.name} | مكدوس بيتي ومونة لبنانية تقليدية`,
      inLanguage: 'ar-LB',
      isPartOf: { '@id': `${SITE.url}#website` },
      about: { '@id': org },
      primaryImageOfPage: `${SITE.url}og.png`,
      dateModified: today,
    },
    {
      '@type': 'Product',
      '@id': `${SITE.url}#makdous`,
      name: `مكدوس ${BRAND.name}`,
      alternateName: `${BRAND.latin} Makdous`,
      description: 'مكدوس بيتي من جنوب لبنان والبقاع: باذنجان محشي بالجوز والفلفل الأحمر والثوم، مغمور بالزيت. المكوّنات: باذنجان، جوز، ثوم، فلفل أحمر، ملح، زيت.',
      image: [`${SITE.url}jar.webp`, `${SITE.url}og.png`],
      brand: { '@type': 'Brand', name: BRAND.name },
      category: 'Food > Preserved vegetables',
      countryOfOrigin: { '@type': 'Country', name: 'Lebanon' },
      weight: { '@type': 'QuantitativeValue', value: JAR_KG, unitCode: 'KGM' },
      offers: PLANS.map((p) => ({
        '@type': 'Offer',
        name: `${p.title} (${p.weight})`,
        price: p.price.toFixed(2),
        priceCurrency: 'USD',
        eligibleQuantity: { '@type': 'QuantitativeValue', value: p.jars, unitText: 'jar' },
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        areaServed: { '@type': 'Country', name: 'Lebanon' },
        url: `${SITE.url}#prices`,
        seller: { '@id': org },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE.url}#faq`,
      inLanguage: 'ar-LB',
      mainEntity: FAQ.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};

const file = new URL('../dist/index.html', import.meta.url);
const html = readFileSync(file, 'utf8')
  .replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
  .replace('<!--jsonld-->', `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`);

if (!html.includes('application/ld+json') || html.includes('<div id="root"></div>')) {
  throw new Error('prerender: placeholders not found in dist/index.html');
}
writeFileSync(file, html);

// The sitemap's lastmod follows the build.
const sitemap = new URL('../dist/sitemap.xml', import.meta.url);
writeFileSync(sitemap, readFileSync(sitemap, 'utf8').replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${today}</lastmod>`));

rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true });
console.log('prerendered dist/index.html');
