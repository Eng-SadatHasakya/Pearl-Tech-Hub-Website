/**
 * Promotions (Pearl's own adverts). Add, change or end a promotion here.
 * placement: 'bar'  = the ribbon across the top of every page (all active ones take turns)
 *            'hero' = a slide in the home page carousel
 *            'tile' = an offer tile in the home page "What's new" grid
 *            'pop'  = a pop-up card (upcoming trainings, offers, news). Pop-ups are paced:
 *                     the first after about 20 s, then at most one every 2.5 minutes, 3 per visit,
 *                     each one at most once a day per visitor, and never again for 7 days once closed.
 * date (YYYY-MM-DD, optional): when a training or event starts; the card says "Starts 12 Jan".
 * end on a pop-up also shows a countdown ("Offer ends in 3 days").
 * draft: true keeps a promotion off the site (use it to prepare one, or as an example).
 * start / end (YYYY-MM-DD, optional): outside these dates the promotion is hidden,
 * at build time AND in the visitor's browser, so an expired advert disappears without a new upload.
 * sponsored: true marks a paid partner placement ("Sponsored" label).
 */
export type Promo = {
  id: string;
  placement: 'bar' | 'hero' | 'tile' | 'pop';
  title: string;
  text?: string;
  kicker?: string;
  cta: string;
  href: string;
  cta2?: { label: string; href: string };
  img?: string;
  clip?: string;
  badge?: string;
  start?: string;
  end?: string;
  sponsored?: boolean;
  date?: string;
  draft?: boolean;
};

export const promos: Promo[] = [
  // ribbon (top of every page): these take turns
  { id: 'bar-pro', placement: 'bar', kicker: 'New', title: 'Seven professional programmes in AI, cloud and cybersecurity.', cta: 'See the programmes', href: '/academy/#professional' },
  { id: 'bar-sms', placement: 'bar', kicker: 'Pearl Schools', title: 'Registers, marks, report cards and fees in one place.', cta: 'Request a free demo', href: 'https://www.pearltechhub.com/schools/#demo' },
  { id: 'bar-ai', placement: 'bar', kicker: 'Free', title: 'The first three modules of the AI course in Pearl Virtual Lab are free.', cta: 'Start learning', href: '/learn/#ai' },
  { id: 'bar-lab', placement: 'bar', kicker: 'For schools', title: 'Get a modern computer lab set up on credit.', cta: 'How it works', href: '/services/computer-labs/' },

  // pop-up cards
  { id: 'pop-pro', placement: 'pop', badge: 'Upcoming training', title: 'Professional programmes: the next intake', text: 'AI-assisted coding, cloud architecture, cybersecurity, AI project management and more. Ask us for the next start date and fees.', cta: 'Reserve a place', href: '/contact/?topic=enrol', img: '/media/photo/p-training-class.webp' },
  { id: 'pop-sms', placement: 'pop', badge: 'Free demo', title: 'See Pearl Schools in action', text: 'Registers, marks, report cards, fees, salaries and a parent portal, built for Ugandan schools.', cta: 'Request a free demo', href: 'https://www.pearltechhub.com/schools/#demo', img: '/media/shot/schools.webp' },
  { id: 'pop-ai', placement: 'pop', badge: 'Free', title: 'Start the AI course free', text: 'The first three modules of the AI course in Pearl Virtual Lab are free: learn how AI works and how to use it well.', cta: 'Start learning', href: '/learn/#ai', img: '/media/shot/lab-ai-lab.webp' },
  { id: 'pop-lab', placement: 'pop', badge: 'For schools', title: 'A computer lab on credit', text: 'We set up the lab, install the software and train learners and teachers.', cta: 'How it works', href: '/services/computer-labs/', img: '/media/photo/robotics-lesson-2.webp' },
  { id: 'pop-kids', placement: 'pop', badge: 'Children', title: 'Coding & robotics for children', text: 'Scratch, mBlock, Python, robotics and AI, from P1 upwards, at school or in holiday classes.', cta: 'Children\'s programmes', href: '/academy/#young', img: '/media/photo/kq-robotics-class.webp' },
  // EXAMPLE of a discount with an end date (draft: not shown). Copy it, set real numbers and dates, remove draft.
  { id: 'pop-offer-example', placement: 'pop', draft: true, badge: 'Offer', title: '10% off website packages', text: 'Order a business website this month and get 10% off the package price.', cta: 'See the packages', href: '/pricing/', img: '/media/shot/pearl.webp', start: '2027-01-01', end: '2027-01-31' },
  // EXAMPLE of a training with a start date (draft: not shown).
  { id: 'pop-camp-example', placement: 'pop', draft: true, badge: 'Upcoming training', title: 'Holiday robotics camp', text: 'Build and code a robot car in two weeks. Ages 8 to 15.', cta: 'Book a place', href: '/contact/?topic=enrol', img: '/media/photo/fire-robot.webp', date: '2027-04-12', end: '2027-04-11' },

  {
    id: 'hero-academy', placement: 'hero', kicker: 'Pearl Academy · Professional programmes',
    title: 'Learn the AI, cloud and security skills companies are hiring for.',
    text: 'Seven programmes, from AI-assisted coding to agentic AI cyber defence, taught by engineers who run production systems.',
    cta: 'Explore programmes', href: '/academy/', cta2: { label: 'Enrol now', href: '/contact/?topic=enrol' },
    clip: '/media/clip/ai-class.mp4', img: '/media/clip/ai-class.webp',
  },
  {
    id: 'hero-schools', placement: 'hero', kicker: 'Robotics & AI for schools',
    title: 'Your learners can build robots this term.',
    text: 'Coding, robotics and AI clubs, teacher training, and a modern computer lab set up on credit if your school needs one.',
    cta: 'Programmes for schools', href: '/academy/for-schools/', cta2: { label: 'Book a visit', href: '/contact/?topic=schools' },
    clip: '/media/clip/kq-robotics-class.mp4', img: '/media/clip/kq-robotics-class.webp',
  },
  {
    id: 'hero-sms', placement: 'hero', kicker: 'Product · Pearl Schools',
    title: 'Run your whole school from one place.',
    text: 'Register, marks, report cards, fees, salaries and a parent portal, built for Ugandan schools.',
    cta: 'See Pearl Schools', href: '/solutions/pearl-schools/', cta2: { label: 'Request a demo', href: 'https://www.pearltechhub.com/schools/#demo' },
    img: '/media/photo/sms-school-visit.webp',
  },
  {
    id: 'hero-robots', placement: 'hero', kicker: 'Built by Pearl Tech Hub',
    title: 'A robot that finds a fire and puts it out.',
    text: 'Explore our Fire-Fighting & Hazard Robot and Robotic Arm in 3D, and ask Pearl, our AI guide, how they work.',
    cta: 'Launch Robotics Explorer', href: 'https://www.pearltechhub.com/robotics/', cta2: { label: 'How we teach robotics', href: '/academy/robotics-automation/' },
    clip: '/media/clip/fire-robot.mp4', img: '/media/clip/fire-robot.webp',
  },
  {
    id: 'hero-software', placement: 'hero', kicker: 'Software & websites',
    title: 'Systems that run hospitals, schools and vaults.',
    text: 'Four systems in production and seven websites live. Tell us what yours has to do.',
    cta: 'See our work', href: '/work/', cta2: { label: 'Start a project', href: '/contact/?topic=project' },
    img: '/media/photo/building-fms.webp',
  },

  { id: 'tile-pro', placement: 'tile', badge: 'New', title: 'Applied Agentic AI Cybersecurity & Defence', text: 'Autonomous security agents, threat investigation and agentic cloud defence.', cta: 'View programme', href: '/academy/agentic-ai-defence/', img: '/media/photo/ai-talk.webp' },
  { id: 'tile-lab', placement: 'tile', badge: 'For schools', title: 'A computer lab on credit', text: 'We set up the lab, install the software and train learners and teachers.', cta: 'How it works', href: '/services/computer-labs/', img: '/media/photo/robotics-lesson.webp' },
  { id: 'tile-vlab', placement: 'tile', badge: 'E-learning', title: 'Pearl Virtual Lab', text: 'Wire circuits, code robots and do chemistry practicals in the browser.', cta: 'Explore the lab', href: '/learn/', img: '/media/shot/lab-titration.webp' },
  { id: 'tile-kids', placement: 'tile', badge: 'Ages 4–15', title: 'Coding & robotics for children', text: 'Scratch, mBlock, Python, robotics and AI, from P1 upwards.', cta: 'Children\'s programmes', href: '/academy/#young', img: '/media/photo/kizito-intro.webp' },
];

export function isLive(p: Promo, today = new Date().toISOString().slice(0, 10)) {
  return (!p.start || p.start <= today) && (!p.end || p.end >= today);
}
export const live = (placement: Promo['placement']) => promos.filter((p) => p.placement === placement && !p.draft && isLive(p));
