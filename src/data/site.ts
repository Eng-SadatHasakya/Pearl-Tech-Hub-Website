/** the Lab Planner app (a separate build, not an Astro page): always opened in its own tab with data-astro-reload */
export const PLANNER = '/services/computer-labs/planner/';

export const site = {
  name: 'Pearl Tech Hub',
  tagline: 'Empowering innovators of tomorrow',
  url: 'https://www.pearltechhub.com',
  founded: 2025,
  email: 'info@pearltechhub.com',
  emailOffice: 'office@pearltechhub.com',
  phones: [
    { label: '+256 775 064 854', tel: '+256775064854', whatsapp: true },
    { label: '+256 766 692 958', tel: '+256766692958' },
    { label: '0393 103 581', tel: '+256393103581' },
  ],
  whatsapp: 'https://wa.me/256775064854',
  address: 'Plot 6, Naguru 3A Vale Road, Naguru, Kampala, Uganda',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Naguru+Vale+Road+Kampala',
  hours: 'Monday to Friday, 9:00 am to 6:00 pm',
  openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
  areaServed: ['Kampala', 'Uganda'],
  /** Review profiles: paste each link once the profile exists; empty ones are hidden. */
  reviews: { google: '', facebook: '', trustpilot: '' } as Record<string, string>,
  /** Google Business Profile (Maps) link, once claimed. */
  googleBusiness: '',
  social: {
    tiktok: 'https://www.tiktok.com/@pearl_tech_hub',
    youtube: 'https://www.youtube.com/@pearltechhub',
  },
  apps: {
    schools: 'https://sms.pearltechhub.com/',
    schoolsSite: 'https://www.pearltechhub.com/schools/',
    schoolsGuide: 'https://www.pearltechhub.com/schools/guide/',
    robotics: 'https://www.pearltechhub.com/robotics/',
    staff: 'https://www.pearltechhub.com/verify/admin.php',
    foundation: 'https://pearltechfoundation.pearltechhub.com/',
  },
  turnstileSiteKey: '0x4AAAAAAFbS4AAhDA0JStsf',
};

export type NavLink = { label: string; href: string; note?: string; icon?: string; img?: string; pos?: string };
export type NavGroup = { title: string; links: NavLink[] };
export type NavItem = { label: string; href: string; groups?: NavGroup[]; feature?: { title: string; text: string; href: string; img: string } };

export const nav: NavItem[] = [
  {
    label: 'Solutions', href: '/solutions/',
    groups: [
      { title: 'Our products', links: [
        { label: 'Pearl Schools', href: '/solutions/pearl-schools/', note: 'School management system', icon: 'school', img: '/media/shot/schools.webp', pos: '28% 50%' },
        { label: 'Pearl Virtual Lab', href: '/solutions/virtual-lab/', note: 'Practical science, robotics and AI online', icon: 'lab', img: '/media/shot/lab-robotic-arm-3d.webp' },
        { label: 'Robotics Explorer', href: '/solutions/robotics-explorer/', note: '3D robots with a voice guide', icon: 'robot', img: '/media/shot/robotics.webp' },
        { label: 'Pearl Verify', href: '/solutions/pearl-verify/', note: 'Staff IDs and attendance by QR', icon: 'qr', img: '/media/shot/verify.webp', pos: '6% 50%' },
      ] },
      { title: 'Services', links: [
        { label: 'Software & systems', href: '/services/software-development/', icon: 'code', img: '/media/shot/fms.webp', pos: '50% 50%' },
        { label: 'Interactive 3D & experiences', href: '/services/interactive-experiences/', icon: 'layers', img: '/media/shot/lab-first-circuit-3d.webp' },
        { label: 'Websites', href: '/services/websites/', icon: 'globe', img: '/media/shot/pearl.webp', pos: '30% 50%' },
        { label: 'AI & automation', href: '/services/ai-automation/', icon: 'brain', img: '/media/photo/ai-tool-demo.webp' },
        { label: 'Cloud & networks', href: '/services/cloud-networking/', icon: 'cloud', img: '/media/photo/desk-sadat.webp' },
        { label: 'IT support & infrastructure', href: '/services/it-support/', icon: 'support', img: '/media/photo/support-desk.webp' },
        { label: 'Computer labs for schools', href: '/services/computer-labs/', icon: 'cpu', img: '/media/photo/robotics-lesson-2.webp' },
      ] },
    ],
    feature: { title: 'Built in Kampala, running every day', text: 'Four systems in production for schools, a hospital, a vault and a facility team.', href: '/work/', img: '/media/photo/building-fms.webp' },
  },
  {
    label: 'Academy', href: '/academy/',
    groups: [
      { title: 'Professional programmes', links: [
        { label: 'AI-Assisted Coding & App Development', href: '/academy/ai-assisted-coding/', img: '/media/photo/p-training-desk.webp' },
        { label: 'Enterprise AI & Multi-Agent Automation', href: '/academy/enterprise-ai-agents/', img: '/media/photo/p-training-class.webp' },
        { label: 'Cloud Architecture & Deployment', href: '/academy/cloud-architecture/', img: '/media/photo/p-training-room.webp' },
        { label: 'Applied AI in Cybersecurity', href: '/academy/ai-cybersecurity/', img: '/media/photo/sadat.webp' },
        { label: 'Agentic AI Cybersecurity & Defence', href: '/academy/agentic-ai-defence/', img: '/media/photo/ai-talk.webp' },
        { label: 'AI Agile Project Management', href: '/academy/ai-agile-project-management/', img: '/media/photo/p-training-team.webp' },
        { label: 'Digital Marketing & Business Automation', href: '/academy/digital-marketing-automation/', img: '/media/photo/marketing-team.webp' },
      ] },
      { title: 'Children & schools', links: [
        { label: 'Coding with Scratch', href: '/academy/scratch-coding/', img: '/media/photo/ai-class.webp' },
        { label: 'mBlock 5 coding & AI projects', href: '/academy/mblock-coding/', img: '/media/pt/mblock-blocks.webp' },
        { label: 'Robotics & Automation', href: '/academy/robotics-automation/', img: '/media/photo/fire-robot.webp' },
        { label: 'AI for kids', href: '/academy/ai-for-kids/', img: '/media/photo/kizito-stage.webp' },
        { label: 'Python for young coders', href: '/academy/python-basics/', img: '/media/pt/one-click-python.webp' },
        { label: 'Projects & trainings (mBlock, robots)', href: '/academy/projects-trainings/', img: '/media/photo/kq-robotics-class.webp' },
        { label: 'For schools: clubs, labs, teachers', href: '/academy/for-schools/', img: '/media/photo/robotics-lesson.webp' },
      ] },
    ],
    feature: { title: 'Robotics at St Kizito High School', text: 'Robotics training, our fire-fighting robot and learners presenting AI at the school exhibition.', href: '/insights/st-kizito-robotics-exhibition/', img: '/media/photo/fire-robot.webp' },
  },
  {
    label: 'Learn online', href: '/learn/',
    groups: [
      { title: 'Pearl Virtual Lab', links: [
        { label: 'Electronics & robotics', href: '/learn/#robotics', img: '/media/shot/lab-line-follower.webp', pos: '22% 50%' },
        { label: 'AI course', href: '/learn/#ai', img: '/media/shot/lab-ai-lab.webp', pos: '8% 50%' },
        { label: 'Mathematics (O and A-Level)', href: '/learn/#maths', img: '/media/shot/lab-maths-board.webp' },
        { label: 'Chemistry practicals', href: '/learn/#chemistry', img: '/media/shot/lab-chemistry-home.webp', pos: '4% 50%' },
        { label: 'For teachers', href: '/learn/#teachers', img: '/media/shot/lab-teacher-dashboard.webp', pos: '4% 50%' },
      ] },
      { title: 'Try now', links: [
        { label: 'Robotics Explorer (live)', href: 'https://www.pearltechhub.com/robotics/', img: '/media/photo/explorer-demo.webp' },
        { label: 'Pearl Schools user guide', href: 'https://www.pearltechhub.com/schools/guide/', img: '/media/sms/guide-player.webp' },
      ] },
    ],
    feature: { title: 'Wire it, code it, run it', text: 'Real parts at real positions, the learner\'s own code running in the browser.', href: '/learn/', img: '/media/shot/lab-robotic-arm-3d.webp' },
  },
  { label: 'Work', href: '/work/' },
  { label: 'Pricing', href: '/pricing/' },
  {
    label: 'Company', href: '/company/',
    groups: [
      { title: 'Pearl Tech Hub', links: [
        { label: 'About us', href: '/company/', img: '/media/photo/exhibition-team.webp' },
        { label: 'Team', href: '/company/#team', img: '/media/photo/team-office.webp' },
        { label: 'Careers', href: '/company/careers/', img: '/media/photo/desk-nicole.webp' },
        { label: 'Insights', href: '/insights/', img: '/media/photo/kizito-intro.webp' },
        { label: 'Pearl Tech Foundation', href: 'https://pearltechfoundation.pearltechhub.com/', img: '/media/shot/foundation.webp', pos: '25% 50%' },
        { label: 'Contact', href: '/contact/', img: '/media/photo/customer-support.webp' },
      ] },
    ],
    feature: { title: 'The people behind Pearl', text: 'Engineers, trainers and support staff working from Naguru, Kampala.', href: '/company/', img: '/media/photo/team-office.webp' },
  },
];
