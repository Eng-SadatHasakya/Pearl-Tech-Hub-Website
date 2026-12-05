import { products } from './products';
import { services } from './services';
import { programmes } from './programmes';
import { cases } from './work';
import { posts } from './posts';

export type Entry = { t: string; d: string; u: string; k: string; x?: string };

export const searchIndex: Entry[] = [
  { t: 'Home', d: 'Pearl Tech Hub: software, AI and tech training', u: '/', k: 'Page' },
  { t: 'Solutions', d: 'Our products and services', u: '/solutions/', k: 'Page' },
  { t: 'Academy', d: 'Professional and children\'s programmes', u: '/academy/', k: 'Page' },
  { t: 'For schools', d: 'Clubs, labs on credit, teacher training', u: '/academy/for-schools/', k: 'Page', x: 'school lab credit club teachers' },
  { t: 'Learn online', d: 'Pearl Virtual Lab', u: '/learn/', k: 'Page', x: 'e-learning online chemistry maths physics' },
  { t: 'Our work', d: 'Systems, websites and school programmes', u: '/work/', k: 'Page', x: 'portfolio clients case studies' },
  { t: 'About us', d: 'Who we are and how we work', u: '/company/', k: 'Page', x: 'team story about' },
  { t: 'Careers', d: 'Work with us', u: '/company/careers/', k: 'Page', x: 'jobs internship' },
  { t: 'Insights', d: 'News and how-tos', u: '/insights/', k: 'Page', x: 'blog news' },
  { t: 'Pricing', d: 'Website packages and system prices in UGX', u: '/pricing/', k: 'Page', x: 'price cost how much ugx quote package fees' },
  { t: 'Projects & trainings', d: 'Block coding, Python, AI and robotics projects with mBlock', u: '/academy/projects-trainings/', k: 'Page', x: 'mblock scratch python makeblock mbot cyberpi codey' },
  { t: 'Contact', d: 'Phone, WhatsApp, email and office', u: '/contact/', k: 'Page', x: 'phone whatsapp email address naguru map' },
  ...products.map((p) => ({ t: p.name, d: p.short, u: `/solutions/${p.slug}/`, k: 'Product', x: p.features.map((f) => f.title).join(' ') })),
  ...services.map((s) => ({ t: s.name, d: s.short, u: `/services/${s.slug}/`, k: 'Service', x: s.offer.map((o) => o.title).join(' ') })),
  ...programmes.map((p) => ({ t: p.title, d: p.short, u: `/academy/${p.slug}/`, k: 'Programme', x: p.pillars.join(' ') + ' ' + p.tools.join(' ') })),
  ...cases.map((c) => ({ t: c.title, d: c.short, u: `/work/${c.slug}/`, k: 'Work', x: c.client + ' ' + c.sector })),
  ...posts.map((p) => ({ t: p.title, d: p.summary, u: `/insights/${p.slug}/`, k: 'Insight' })),
];
