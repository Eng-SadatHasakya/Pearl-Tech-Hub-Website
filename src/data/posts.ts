export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  tag: string;
  img: string;
  summary: string;
  body: string; // simple HTML
};

export const posts: Post[] = [
  {
    slug: 'st-kizito-robotics-exhibition', tag: 'Robotics', date: '2026-10-16', img: '/media/photo/exhibition-team.webp',
    title: 'Robots, AI and a full tent at the St Kizito High School exhibition',
    summary: 'Our team set up a stand, tested a fire-fighting robot on the bench and watched St Kizito learners present our AI tool to their parents.',
    body: `<p>In October our team spent the exhibition day at St Kizito High School in Namugongo, where we run robotics training for the learners.</p>
<h2>Setting up</h2><p>We arrived early to set up our space in the exhibition tents: the robots on the bench, a screen running <a href="/solutions/robotics-explorer/">Robotics Explorer</a> and the team in Pearl Tech Hub colours to answer questions.</p>
<h2>The fire-fighting robot</h2><p>The star of the stand was our fire-fighting robot: a four-wheel car with flame sensors and a water pump. It finds a candle, drives towards it and puts it out. We kept testing it through the day as visitors brought their own questions about how it decides where to go.</p>
<h2>Learners on stage</h2><p>The proudest moment belonged to the learners. Students of St Kizito presented Pearl Tech Hub's AI tool to the parents from the main stage, explaining what it does and how it works.</p>
<h2>Why exhibitions matter</h2><p>A robot that works in front of a crowd teaches more than a page of notes. Learners explain their thinking, parents see what their children can do, and other schools ask how to start. If you would like robotics at your school, see our <a href="/academy/for-schools/">programmes for schools</a>.</p>`,
  },
  {
    slug: 'robotics-introduction-kampala-quality', tag: 'Training', date: '2026-10-03', img: '/media/photo/kq-robotics-class.webp',
    title: 'Did you know robots are all around us? Robotics at Kampala Quality',
    summary: 'Primary learners at Kampala Quality met robotics and machine learning in their school computer lab.',
    body: `<p>Our robotics introduction at Kampala Quality started with a question: did you know that robots are all around us?</p>
<p>Learners named the machines they already know, from washing machines to phones that recognise faces, and then looked at how a machine learns: by being shown many examples, being told which answers are right, and slowly getting better.</p>
<h2>In the computer lab</h2><p>The session ran in the school's own computer lab, with every learner at a computer. We use activities children can try straight away, then build up to coding and robotics in the following weeks with <a href="/academy/scratch-coding/">Scratch</a>, <a href="/academy/mblock-coding/">mBlock</a> and <a href="/academy/robotics-automation/">Arduino robots</a>.</p>
<p>If your school does not have a lab yet, we can <a href="/services/computer-labs/">set one up on credit</a>.</p>`,
  },
  {
    slug: 'ai-bootcamp-day-one', tag: 'AI', date: '2026-01-30', img: '/media/photo/ai-class.webp',
    title: 'Day one of our AI bootcamp: AI in everyday life',
    summary: 'The first Pearl Tech Hub AI bootcamp opened with how AI already shapes our day, and how to use it well.',
    body: `<p>On 30 January 2026 we opened our first AI bootcamp at Pearl Tech Hub. The theme of day one was AI in everyday life.</p>
<h2>What we covered</h2><ul><li>A brief history of AI and the types of AI</li><li>How machines learn, and the difference between supervised and unsupervised learning</li><li>What language models such as ChatGPT can and cannot do</li><li>Best practices for prompt engineering</li></ul>
<p>Through February we followed the bootcamp with a series of short lessons on our TikTok channel, from "What is AI?" to the types of machine learning.</p>
<p>AI is no longer optional but foundational. Our <a href="/academy/">professional programmes</a> now take these ideas into coding, cloud, cybersecurity and project management.</p>`,
  },
  {
    slug: 'what-is-an-it-audit', tag: 'IT support', date: '2026-06-12', img: '/media/photo/desk-nicole.webp',
    title: 'What is an IT audit, and does your organisation need one?',
    summary: 'A tech audit is a check-up of your computers, network, accounts and backups, with a clear list of what to fix first.',
    body: `<p>Most organisations only look at their IT when something breaks. An IT audit looks before that happens.</p>
<h2>What we check</h2><ul><li><strong>Devices:</strong> age, health, updates and antivirus on every computer</li><li><strong>Network:</strong> Wi-Fi, cabling, firewall and who can connect</li><li><strong>Accounts:</strong> email, passwords, two-step sign-in and former staff who still have access</li><li><strong>Data:</strong> where files live, who can see them, and whether backups actually restore</li><li><strong>Software:</strong> licences and systems you pay for but do not use</li></ul>
<h2>What you get</h2><p>A short report written for management, with each risk ranked and the cost of fixing it, and a technical list for whoever does the work. Many fixes cost nothing but time.</p>
<p>Book an audit through our <a href="/services/it-support/">IT support</a> team.</p>`,
  },
  {
    slug: 'why-your-computer-is-slow', tag: 'Tips', date: '2025-12-04', img: '/media/photo/support-desk.webp',
    title: 'Why your computer is slow, and what to do about it',
    summary: 'Five common causes of a slow computer and the fixes that usually work, from our IT support desk.',
    body: `<p>"My computer is slow" is the most common call our support desk gets. These are the usual causes.</p>
<ol><li><strong>Too many programs start with Windows.</strong> Open Task Manager, go to Startup apps and turn off what you do not need.</li><li><strong>The disk is nearly full.</strong> Keep at least 15% free. Clear Downloads and run Disk Clean-up.</li><li><strong>A virus or unwanted software.</strong> Run a full scan with Windows Security.</li><li><strong>Updates waiting.</strong> Let Windows finish updating and restart.</li><li><strong>Old hardware.</strong> Replacing a hard disk with an SSD often makes an old computer feel new.</li></ol>
<p>Lost files while trying to fix it? We also do <a href="/services/it-support/">data recovery</a>.</p>`,
  },
];
