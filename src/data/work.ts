export type Case = {
  slug: string;
  client: string;
  title: string;
  kind: 'system' | 'website' | 'training';
  sector: string;
  short: string;
  img: string;
  url?: string;
  ping?: string;
  challenge: string;
  built: string[];
  result: string;
  tags: string[];
};

export const cases: Case[] = [
  {
    slug: 'rhino-fms', client: 'Rhino Investments Ltd', kind: 'system', sector: 'Construction & facilities',
    title: 'Rhino FMS: the operations centre for buildings in use',
    short: 'Assets, maintenance, utilities and vendors in one place for the team on site and their managers.',
    img: '/media/shot/fms.webp', url: 'https://fms.rhinoinvestmentsltd.com/login', ping: 'https://fms.rhinoinvestmentsltd.com/',
    challenge: 'Rhino Investments builds and then runs buildings. Maintenance requests, utility readings, assets and contractors were tracked across paper, spreadsheets and phone calls, so managers could not see what was outstanding or what it cost.',
    built: ['Asset register and maintenance work orders', 'Utilities tracking and vendor management', 'Dashboards with response and repair times', 'Notifications by email and in the browser, installable as an app', 'Hosted on Pearl\'s server with HTTPS'],
    result: 'One live system at fms.rhinoinvestmentsltd.com that the site team and management sign in to every day.',
    tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'PWA', 'Nginx'],
  },
  {
    slug: 'direct-aid-hims', client: 'Direct Aid Uganda', kind: 'system', sector: 'Health',
    title: 'Direct Aid HIMS: one record for every patient',
    short: 'Patients, doctors and care kept in one record, so the next person at the desk knows what the last one did.',
    img: '/media/shot/hims.webp', url: 'https://hims.artytechcreators.com/login', ping: 'https://hims.artytechcreators.com/',
    challenge: 'A health provider needed patient registration, consultations, the laboratory and records to share one history instead of separate books.',
    built: ['Patient registration and visit history', 'Doctor consultations and orders', 'Laboratory results, including analyser updates', 'Role-based sign-in for each department'],
    result: 'A hospital information system in daily use, still growing module by module.',
    tags: ['Web app', 'Health records', 'Lab integration'],
  },
  {
    slug: 'my-vault', client: 'My Vault Limited', kind: 'system', sector: 'Secure custody',
    title: 'My Vault: custody, receipts anyone can verify',
    short: 'Client and staff portals for a secure vault, with Safe Keeping Receipts buyers can check online.',
    img: '/media/shot/myvault-system.webp', url: 'https://myvaultltd.com/', ping: 'https://myvaultltd.com/',
    challenge: 'A vault in Entebbe that keeps gold, precious minerals, licensed firearms and documents needed clients to deposit and track items, and buyers to confirm a receipt was genuine.',
    built: ['Website explaining services and daily rates, light and dark theme', 'Client and staff portals with two-step sign-in', 'Deposits that each issue a Safe Keeping Receipt with a code and PIN', 'Public receipt verification', 'Documents checked on upload, billing, printouts and branded emails'],
    result: 'The website and the custody system both live at myvaultltd.com.',
    tags: ['Portals', 'Verification', 'Two-step sign-in', 'Billing'],
  },
  {
    slug: 'helix-minerals', client: 'Helix Minerals Limited', kind: 'website', sector: 'Minerals & trade',
    title: 'Helix Minerals: provenance you can follow',
    short: 'Precious metals, gemstones and industrial minerals, traded with documented provenance from origin to settlement.',
    img: '/media/shot/helix-full.webp', url: 'https://helixmineralslimited.com/',
    challenge: 'A minerals trader needed international buyers to trust its process before the first call.',
    built: ['Company website with products, process and compliance', 'Enquiry forms protected by Cloudflare Turnstile', 'Fast loading and mobile-first layout'],
    result: 'Live at helixmineralslimited.com.', tags: ['Website', 'Turnstile', 'Mobile-first'],
  },
  {
    slug: 'vnone', client: 'VNONE Limited', kind: 'website', sector: 'Gold refining',
    title: 'VNONE: gold refining with live metal prices',
    short: 'Gold refining and precious-minerals trade from Kampala, with live metal prices across the top.',
    img: '/media/shot/vnone-full.webp', url: 'https://vnonelimited.com/',
    challenge: 'A refinery wanted a site that showed it was active in the market today, not a brochure.',
    built: ['Website with services and process', 'Live metal price ticker', 'Protected enquiry forms'],
    result: 'Live at vnonelimited.com.', tags: ['Website', 'Live prices'],
  },
  {
    slug: 'arivanka', client: 'ARIVANKA Limited', kind: 'website', sector: 'Agricultural exports',
    title: 'ARIVANKA: certified exports from Uganda',
    short: 'Certified cacao, coffee and Nile perch exported from Uganda to South Africa.',
    img: '/media/shot/arivanka-full.webp', url: 'https://arivankalimited.com/',
    challenge: 'An exporter needed buyers abroad to see products, certification and supply capacity in one place.',
    built: ['Product pages for cacao, coffee and Nile perch', 'Certification and supply information', 'Protected enquiry forms'],
    result: 'Live at arivankalimited.com.', tags: ['Website', 'Export'],
  },
  {
    slug: 'rhino-investments', client: 'Rhino Investments Ltd', kind: 'website', sector: 'Construction',
    title: 'Rhino Investments: twenty years of building',
    short: 'Construction, materials, machinery and facility management in Uganda.',
    img: '/media/shot/rhino-full.webp', url: 'https://rhinoinvestmentsltd.com/',
    challenge: 'A long-established construction company needed a site that matched its record and linked to its facility management system.',
    built: ['Company website for construction, materials and machinery', 'Link to the Rhino FMS sign-in'],
    result: 'Live at rhinoinvestmentsltd.com.', tags: ['Website'],
  },
  {
    slug: 'pearl-tech-foundation', client: 'Pearl Tech Foundation', kind: 'website', sector: 'Education charity',
    title: 'Pearl Tech Foundation: tech education for remote schools',
    short: 'The charitable arm of Pearl Tech Hub, bringing AI, robotics and coding to schools with no computer lab.',
    img: '/media/shot/foundation-full.webp', url: 'https://pearltechfoundation.pearltechhub.com/',
    challenge: 'The foundation needed to explain how paid programmes fund free ones and let partners sponsor learners.',
    built: ['Programmes, impact and partnership pages', 'Eight languages and a light and dark theme', 'Partner sign-in and proposal'],
    result: 'Live at pearltechfoundation.pearltechhub.com.', tags: ['Website', 'Multi-language'],
  },
  {
    slug: 'st-kizito-robotics', client: 'St Kizito High School, Namugongo', kind: 'training', sector: 'Education',
    title: 'Robotics and AI at St Kizito High School',
    short: 'Robotics training, a fire-fighting robot and learners presenting an AI tool to parents at the school exhibition.',
    img: '/media/photo/kizito-stage.webp',
    challenge: 'The school wanted its learners to build and present real technology, not only read about it.',
    built: ['Introduction to robotics sessions for learners', 'A fire-fighting robot built and tested by the Pearl Tech Hub team', 'Learners presenting an AI tool to parents on stage', 'A Pearl Tech Hub stand with Robotics Explorer at the exhibition'],
    result: 'Learners showed working robots and AI to parents and visitors at the school exhibition in October 2026.',
    tags: ['Robotics', 'AI', 'Exhibition'],
  },
  {
    slug: 'kampala-quality-robotics', client: 'Kampala Quality Kindergarten', kind: 'training', sector: 'Education',
    title: 'Robotics introduction at Kampala Quality',
    short: 'Primary learners discovering robots and how AI learns, in the school\'s computer lab.',
    img: '/media/photo/kq-robotics-class.webp',
    challenge: 'Introduce primary learners to robotics and AI in a way they enjoy and remember.',
    built: ['Robotics introduction in the computer lab', 'How AI learns, with examples from daily life', 'Hands-on activities on the school computers'],
    result: 'A robotics and AI introduction for primary learners, delivered in the school\'s own lab.',
    tags: ['Robotics', 'AI', 'Primary'],
  },
];

// Partners exactly as shown on the live pearltechhub.com home page (logo cards from its media library)
export const partners = [
  { name: 'Arivanka Limited', logo: '/media/partner/arivanka.png', href: '/work/arivanka/', kind: 'Client' },
  { name: 'Kampala Quality Kindergarten', logo: '/media/partner/kq.png', href: '/work/kampala-quality-robotics/', kind: 'School' },
  { name: 'Rhino Investments Ltd', logo: '/media/partner/rhino.png', href: '/work/rhino-fms/', kind: 'Client' },
  { name: 'St. Kizito High School Namugongo', logo: '/media/partner/kizito.png', href: '/work/st-kizito-robotics/', kind: 'School' },
  { name: 'VN One', logo: '/media/partner/vnone.png', href: '/work/vnone/', kind: 'Client' },
  { name: 'Helix Minerals Limited', logo: '/media/partner/helix.png', href: '/work/helix-minerals/', kind: 'Client' },
  { name: 'My Vault Limited', logo: '/media/partner/myvault.png', href: '/work/my-vault/', kind: 'Client' },
  { name: 'Pearl Tech Foundation', logo: '/media/partner/foundation.png', href: '/work/pearl-tech-foundation/', kind: 'Foundation' },
  { name: 'Pearl Schools', logo: '/media/partner/pearl-schools.png', href: '/solutions/pearl-schools/', kind: 'Our product' },
];
export const schools = partners.filter((p) => p.kind === 'School');
