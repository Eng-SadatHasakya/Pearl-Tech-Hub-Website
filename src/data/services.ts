export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  img: string;
  intro: string[];
  offer: { title: string; text: string }[];
  /** shown as "Every website we launch…" (our launch standard) */
  includes?: { title: string; text: string }[];
  process?: string[];
  proof: { label: string; href: string }[];
  stack: string[];
  /** the page's own tool (Computer labs: the lab planner); its button comes first in the hero */
  tool?: 'planner';
};

export const services: Service[] = [
  {
    slug: 'software-development', name: 'Software & systems', icon: 'code', img: '/media/photo/building-fms.webp',
    short: 'Custom systems for schools, hospitals, finance and operations: web, mobile, ERP and CRM.',
    intro: [
      'We design, build and run software end to end, from the database to the sign-in page to the server it lives on. Four of our systems are in production and used every working day: a school management platform, a hospital information system, a custody and receipt system for a secure vault, and a facility management system for a construction company.',
      'Every system ships with sign-in and roles, an audit trail, backups and a person to call. A system is finished when the person using it at 8 a.m. on a Monday has no reason to call us.',
    ],
    offer: [
      { title: 'Web applications', text: 'Portals, dashboards and back-office systems that run in any browser.' },
      { title: 'Mobile apps', text: 'Android and iPhone apps, and installable web apps that work offline.' },
      { title: 'ERP & CRM', text: 'Finance, stock, HR and customer systems shaped around how your organisation works.' },
      { title: 'E-commerce', text: 'Online shops and ordering with mobile money and card payments.' },
      { title: 'Integrations & APIs', text: 'Connecting systems, SMS, email, WhatsApp and payment providers.' },
      { title: 'Maintenance', text: 'Hosting, monitoring, updates, backups and support after launch.' },
    ],
    process: ['Discover: we sit with the people who will use it', 'Design: screens and data agreed before code', 'Build in short steps you can see and try', 'Launch with training and a user guide', 'Run it: monitoring, backups, support'],
    proof: [
      { label: 'Pearl Schools', href: '/solutions/pearl-schools/' },
      { label: 'Rhino FMS', href: '/work/rhino-fms/' },
      { label: 'Direct Aid HIMS', href: '/work/direct-aid-hims/' },
      { label: 'My Vault', href: '/work/my-vault/' },
    ],
    stack: ['TypeScript', 'Node.js', 'Python', 'PHP', 'React', 'PostgreSQL', 'MySQL', 'Linux', 'Nginx'],
  },
  {
    slug: 'interactive-experiences', name: 'Interactive 3D & experiences', icon: 'layers', img: '/media/photo/explorer-demo.webp',
    short: 'Interactive presentations, 3D product explorers, touch-screen kiosks and visual experiences people remember.',
    intro: [
      'A brochure is read once. An experience is played with, shown to colleagues and remembered. We build interactive 3D and visual experiences that run in any browser and on touch screens: products you can turn, open and take apart, presentations that respond to the audience, and exhibits that answer questions by voice.',
      'Our own work shows what this looks like: Robotics Explorer lets visitors take Pearl\'s robots apart in 3D and ask an AI guide about any part, and the Pearl Virtual Lab puts real electronic parts, robots and chemistry glassware at their real sizes in the browser.',
    ],
    offer: [
      { title: '3D product explorers', text: 'Customers turn, open and explore a product in 3D, on a website or a sales tablet.' },
      { title: 'Interactive presentations', text: 'Pitches, reports and training that the audience clicks through, with live data and animation.' },
      { title: 'Touch-screen kiosks', text: 'Exhibition and reception displays that run all day, with an optional voice guide.' },
      { title: 'Virtual tours & showrooms', text: 'Spaces, sites and products presented as an experience rather than a gallery.' },
      { title: 'AI guides', text: 'An on-screen guide that answers visitors\' questions by voice or text.' },
      { title: 'Launch & event visuals', text: 'Animated visuals and microsites for launches, open days and events.' },
    ],
    process: ['Story: what the audience should feel and remember', 'Look: the visual direction and the interactions', 'Build: 3D, animation and content, on real devices', 'Test with real visitors, on the screens it will run on', 'Run it at your event or online, with support'],
    proof: [
      { label: 'Robotics Explorer', href: '/solutions/robotics-explorer/' },
      { label: 'Pearl Virtual Lab', href: '/solutions/virtual-lab/' },
      { label: 'St Kizito exhibition stand', href: '/work/st-kizito-robotics/' },
    ],
    stack: ['Three.js / WebGL', 'TypeScript', 'GSAP', 'Speech & AI APIs', 'Touch-screen kiosks'],
  },
  {
    slug: 'websites', name: 'Websites', icon: 'globe', img: '/media/shot/myvault-full.webp',
    short: 'Fast, secure company websites that explain what you do and bring in enquiries.',
    intro: [
      'We have built and run websites for organisations in gold refining, precious minerals, construction, agricultural exports, secure custody, education and technology. Each is written for its own customers, loads quickly on a phone, and is protected against spam and attacks.',
      'We write the words with you, use your own photos and videos, and set up the email, domain and analytics so the site keeps working after launch.',
    ],
    offer: [
      { title: 'Company websites', text: 'Clear pages for your services, people and proof, with enquiry forms that reach you.' },
      { title: 'Product & landing pages', text: 'One page that sells one thing, built for adverts and campaigns.' },
      { title: 'Client portals', text: 'Sign-in areas where your clients see their own records.' },
      { title: 'Multi-language sites', text: 'English plus the languages your customers read.' },
      { title: 'Hosting, domains & email', text: 'Domain, HTTPS, business email and backups set up and looked after.' },
      { title: 'Search & speed', text: 'Search-engine basics, sharing previews and fast loading on mobile data.' },
      { title: 'Local SEO & Google Business Profile', text: 'Show up on Google Maps and in "near me" searches, with landing pages for each service and area.' },
      { title: 'Reviews & reputation', text: 'Google, Facebook and Trustpilot profiles set up, and an easy way for happy customers to leave a review.' },
      { title: 'Privacy & cookie compliance', text: 'Privacy policy, children\'s data and a cookie banner written for Uganda\'s Data Protection and Privacy Act, 2019.' },
    ],
    includes: [
      { title: 'Google Search Console', text: 'Your site verified with Google, the sitemap submitted, and indexing and search errors watched.' },
      { title: 'Bing Webmaster Tools', text: 'The same for Bing, which also feeds Microsoft Copilot, DuckDuckGo and Yahoo.' },
      { title: 'robots.txt & sitemap.xml', text: 'Search engines are told what to read; the sitemap updates itself with every new page.' },
      { title: 'Google Business Profile', text: 'Set up or tidied, with the same name, address and phone as the website, so you appear on Maps.' },
      { title: 'A landing page per service', text: 'Pages written the way customers search: "your business – service in your area".' },
      { title: 'Tested with PageSpeed Insights', text: 'Images, fonts and code tuned so pages open quickly on phones and mobile data.' },
      { title: 'Microsoft Clarity', text: 'Heatmaps and session recordings show how visitors use the site; switched on only with their consent.' },
      { title: 'Reviews everywhere', text: 'Google, Facebook and Trustpilot profiles linked from the site, with a simple way to ask customers for reviews.' },
      { title: 'Privacy, children & cookies', text: 'A privacy policy, children\'s personal data protection and a cookie banner, under Uganda\'s Data Protection and Privacy Act, 2019.' },
      { title: 'Cloudflare', text: 'DNS, HTTPS, caching worldwide, and protection from attacks and spam bots.' },
    ],
    proof: [
      { label: 'Helix Minerals', href: '/work/helix-minerals/' },
      { label: 'VNONE Limited', href: '/work/vnone/' },
      { label: 'ARIVANKA Limited', href: '/work/arivanka/' },
      { label: 'Rhino Investments', href: '/work/rhino-investments/' },
      { label: 'My Vault', href: '/work/my-vault/' },
      { label: 'Pearl Tech Foundation', href: '/work/pearl-tech-foundation/' },
    ],
    stack: ['HTML & CSS', 'TypeScript', 'Astro', 'PHP', 'Cloudflare Turnstile', 'cPanel & VPS hosting'],
  },
  {
    slug: 'ai-automation', name: 'AI & automation', icon: 'brain', img: '/media/photo/ai-tool-demo.webp',
    short: 'AI assistants, agents and automations that take repetitive work off your team.',
    intro: [
      'We put AI to work inside organisations: assistants that answer from your own documents, agents that sort requests and draft replies, and automations that move data between the systems you already use.',
      'We start with the process, not the tool. If a task is better done by a simple rule than by AI, we will say so. Where AI is used, people stay in charge of the decisions that matter, and every action is logged.',
    ],
    offer: [
      { title: 'AI assistants', text: 'Chat assistants trained on your policies, products and documents.' },
      { title: 'AI agents', text: 'Agents that handle a workflow end to end, with approval steps.' },
      { title: 'Machine learning', text: 'Models for prediction, classification and recognition from your data.' },
      { title: 'Process automation', text: 'Reports, reminders and data entry that run on their own.' },
      { title: 'AI in your systems', text: 'Adding AI features such as tutoring, summaries and search to existing software.' },
      { title: 'AI training for teams', text: 'Practical sessions so your staff use AI well and safely.' },
    ],
    proof: [
      { label: 'Pearl, the AI guide in Robotics Explorer', href: '/solutions/robotics-explorer/' },
      { label: 'AI tutor in Pearl Schools', href: '/solutions/pearl-schools/' },
      { label: 'Enterprise AI programme', href: '/academy/enterprise-ai-agents/' },
    ],
    stack: ['LLM APIs', 'Agent frameworks', 'Python', 'Vector search', 'Azure AI', 'Automation platforms'],
  },
  {
    slug: 'cloud-networking', name: 'Cloud & networks', icon: 'cloud', img: '/media/photo/desk-sadat.webp',
    short: 'Cloud migration, servers, networks, firewalls and VPNs, designed and looked after.',
    intro: [
      'We move systems to the cloud, set up and secure servers, and design networks for offices and schools. Our engineers have worked with Microsoft Azure, AWS, virtualisation, firewalls, VPNs and monitoring across Uganda, Canada and China.',
    ],
    offer: [
      { title: 'Cloud migration', text: 'Moving email, files and systems to Microsoft 365, Azure, AWS or Google Cloud.' },
      { title: 'Servers & hosting', text: 'Linux and Windows servers, VPS hosting, HTTPS and backups.' },
      { title: 'Office & school networks', text: 'Cabling, Wi-Fi, switches and internet sharing that stay up.' },
      { title: 'Security', text: 'Firewalls, VPNs, access control and two-step sign-in.' },
      { title: 'Monitoring', text: 'Alerts before users notice a problem.' },
      { title: 'Tech audits', text: 'A clear report on what you have, what is at risk and what to fix first.' },
    ],
    proof: [{ label: 'Cloud Architecture programme', href: '/academy/cloud-architecture/' }],
    stack: ['Microsoft Azure', 'AWS', 'Google Cloud', 'Microsoft 365', 'Linux', 'Nginx', 'pfSense / firewalls'],
  },
  {
    slug: 'it-support', name: 'IT support & infrastructure', icon: 'support', img: '/media/photo/customer-support.webp',
    short: 'Help desk, maintenance, Microsoft 365, CCTV and on-site support for offices and schools.',
    intro: [
      'We keep computers, printers, networks and accounts working so your team can get on with their jobs. Support is remote or on site in Kampala, with regular maintenance visits for organisations that want problems prevented rather than fixed.',
    ],
    offer: [
      { title: 'Help desk', text: 'Phone, WhatsApp and remote support for staff.' },
      { title: 'Maintenance', text: 'Updates, virus protection, clean-ups and hardware checks.' },
      { title: 'Microsoft 365 setup', text: 'Business email, Teams, OneDrive and licences.' },
      { title: 'CCTV installation', text: 'Cameras, recording and remote viewing.' },
      { title: 'Data recovery', text: 'Getting lost files back and setting up backups so it does not happen again.' },
      { title: 'Tech audits', text: 'A full check of your IT, with a prioritised list of fixes.' },
    ],
    proof: [{ label: 'Computer labs for schools', href: '/services/computer-labs/' }],
    stack: ['Windows', 'Microsoft 365', 'Networking', 'CCTV', 'Backup tools'],
  },
  {
    slug: 'computer-labs', name: 'Computer labs for schools', icon: 'cpu', img: '/media/photo/kq-robotics-class.webp',
    short: 'We set up a modern computer lab, on credit if needed, and train the learners and teachers.',
    intro: [
      'If your school does not have a computer lab, Pearl Tech Hub sets one up: computers, network, internet sharing, software and the Pearl Virtual Lab. Schools can pay on a credit basis.',
      'We then train the learners in coding, robotics and AI, and train teachers so the lab is used every week, not locked.',
    ],
    offer: [
      { title: 'Lab setup', text: 'Computers, furniture layout, cabling, power and internet, planned to scale before we start.' },
      { title: 'Payment on credit', text: 'Spread the cost so the lab opens now.' },
      { title: 'Software', text: 'Office, coding tools, Scratch, mBlock and the Pearl Virtual Lab.' },
      { title: 'Robotics kits', text: 'Arduino and robot kits for a school robotics club.' },
      { title: 'Learner training', text: 'Coding, robotics, AI and IT basics, in school hours or as a club.' },
      { title: 'Teacher training', text: 'So teachers can run lessons themselves.' },
    ],
    proof: [{ label: 'Programmes for schools', href: '/academy/for-schools/' }],
    stack: ['Windows', 'Networking', 'Scratch & mBlock', 'Arduino', 'Pearl Virtual Lab'],
    tool: 'planner',
  },
  {
    slug: 'digital-marketing', name: 'Digital marketing & design', icon: 'megaphone', img: '/media/photo/marketing-team.webp',
    short: 'Social media, adverts, design and campaigns that bring in customers.',
    intro: ['Our digital marketing team plans and runs social media, produces short videos and designs, and runs paid adverts, then shows you what each shilling brought back.'],
    offer: [
      { title: 'Social media management', text: 'TikTok, Facebook, Instagram and LinkedIn content calendars.' },
      { title: 'Paid adverts', text: 'Meta, TikTok and Google campaigns with clear reporting.' },
      { title: 'Graphic design', text: 'Logos, posters, flyers and brand kits.' },
      { title: 'Video', text: 'Short videos for social media and websites.' },
    ],
    proof: [{ label: 'Digital Marketing programme', href: '/academy/digital-marketing-automation/' }],
    stack: ['Canva', 'Meta Ads', 'TikTok Ads', 'Google Ads'],
  },
];
