import { products } from '../data/products';
import { services } from '../data/services';
import { programmes } from '../data/programmes';
import { cases } from '../data/work';
import { posts } from '../data/posts';

const base = 'https://www.pearltechhub.com';
export function GET() {
  const paths = [
    '/', '/solutions/', '/academy/', '/academy/for-schools/', '/learn/', '/work/', '/company/', '/company/careers/', '/insights/', '/contact/', '/pricing/', '/academy/projects-trainings/', '/privacy/', '/terms/',
    ...products.map((p) => `/solutions/${p.slug}/`),
    ...services.map((s) => `/services/${s.slug}/`),
    ...programmes.map((p) => `/academy/${p.slug}/`),
    ...cases.map((c) => `/work/${c.slug}/`),
    ...posts.map((p) => `/insights/${p.slug}/`),
    '/schools/', '/robotics/',
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
