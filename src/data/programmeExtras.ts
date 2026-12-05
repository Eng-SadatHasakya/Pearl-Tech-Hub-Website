// Extra, visual material for each Academy programme page: what you build, the classroom, and learning materials.
export type Extra = {
  visual: { kind: 'code' | 'flow' | 'kanban' | 'radar' | 'blocks' | 'convert' | 'robot' | 'neural' | 'turtle' | 'desktop' | 'funnel' | 'pipeline'; caption: string };
  builds: { icon: string; title: string; text: string }[];
  gallery: { src: string; caption: string; clip?: string }[];
  materials: { title: string; text: string; href: string; kind: string }[];
};

const S = (n: string) => `/media/photo/${n}.webp`;

export const extras: Record<string, Extra> = {
  'ai-assisted-coding': {
    visual: { kind: 'code', caption: 'An AI assistant suggests code, the tests run, and the app ships: the loop you practise every session.' },
    builds: [
      { icon: 'code', title: 'A Python toolkit', text: 'Scripts that rename files, read spreadsheets and send reports, written with an AI pair-programmer.' },
      { icon: 'globe', title: 'A web application', text: 'Sign-in, a database and an API, deployed at its own address with HTTPS.' },
      { icon: 'check', title: 'A tested codebase', text: 'Automated tests the AI helped write, running on every change in GitHub.' },
    ],
    gallery: [{ src: S('building-fms'), caption: 'Building a production system at Pearl Tech Hub' }, { src: S('office-work'), caption: 'Code review at the desk' }, { src: S('trainer-desk-2'), caption: 'Working sessions in Naguru' }],
    materials: [
      { title: 'Visual Studio Code', text: 'The editor used in class.', href: 'https://code.visualstudio.com/', kind: 'Tool' },
      { title: 'Python downloads', text: 'Install Python before the first session.', href: 'https://www.python.org/downloads/', kind: 'Tool' },
      { title: 'GitHub Skills', text: 'Free interactive Git and GitHub courses.', href: 'https://skills.github.com/', kind: 'Course' },
    ],
  },
  'enterprise-ai-agents': {
    visual: { kind: 'flow', caption: 'An orchestrator hands work to specialist agents that call business systems; a person approves before anything is sent.' },
    builds: [
      { icon: 'agents', title: 'A team of agents', text: 'An orchestrator with email, document and reporting agents that split one job between them.' },
      { icon: 'layers', title: 'An assistant on your documents', text: 'Answers from your own policies and files, with sources shown.' },
      { icon: 'bolt', title: 'An automated workflow', text: 'Requests sorted, records updated and replies drafted, with an approval step and a full log.' },
    ],
    gallery: [{ src: S('ai-tool-demo'), caption: 'An AI tool presented to an audience' }, { src: S('ai-talk'), caption: 'AI sessions at Pearl Tech Hub' }, { src: S('office-work'), caption: 'Building integrations' }],
    materials: [
      { title: 'Microsoft Learn: AI', text: 'Free modules on Azure AI services and agents.', href: 'https://learn.microsoft.com/en-us/training/', kind: 'Course' },
      { title: 'OWASP Top 10 for LLM apps', text: 'Security risks to design agents against.', href: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/', kind: 'Guide' },
      { title: 'Pearl AI course', text: 'Working with AI, in the Pearl Virtual Lab.', href: '/learn/#ai', kind: 'Lab' },
    ],
  },
  'cloud-architecture': {
    visual: { kind: 'flow', caption: 'Traffic enters through a load balancer, runs on app servers across regions, and lands in managed databases and storage.' },
    builds: [
      { icon: 'cloud', title: 'A three-tier deployment', text: 'Load balancer, app servers and a managed database, on two clouds.' },
      { icon: 'shield', title: 'A secure network', text: 'Subnets, firewalls, private links and least-privilege identities.' },
      { icon: 'chart', title: 'A cost and recovery plan', text: 'Monthly budget alerts, backups and a tested restore.' },
    ],
    gallery: [{ src: S('desk-sadat'), caption: 'Cloud and server work at the desk' }, { src: S('support-desk'), caption: 'Support and operations' }, { src: S('trainer-desk'), caption: 'Hands-on sessions' }],
    materials: [
      { title: 'Azure free account', text: 'Free services to practise on.', href: 'https://azure.microsoft.com/en-us/free/', kind: 'Cloud' },
      { title: 'AWS Free Tier', text: 'Free EC2, S3 and more for learning.', href: 'https://aws.amazon.com/free/', kind: 'Cloud' },
      { title: 'Google Cloud free program', text: 'Free credit and always-free products.', href: 'https://cloud.google.com/free', kind: 'Cloud' },
    ],
  },
  'ai-cybersecurity': {
    visual: { kind: 'radar', caption: 'AI watches the traffic, flags what looks wrong, and the firewall stops it before it reaches your systems.' },
    builds: [
      { icon: 'shield', title: 'A hardened network', text: 'Firewall rules, VPN, segmentation and two-step sign-in on a sample office network.' },
      { icon: 'radar', title: 'An AI detection dashboard', text: 'Logs collected and anomalies flagged automatically.' },
      { icon: 'check', title: 'An incident playbook', text: 'Who does what, in which order, when ransomware strikes.' },
    ],
    gallery: [{ src: S('trainer-desk'), caption: 'Security labs at Pearl Tech Hub' }, { src: S('customer-support'), caption: 'Support and monitoring' }, { src: S('desk-laptop'), caption: 'Hands-on configuration' }],
    materials: [
      { title: 'OWASP Top 10', text: 'The most common web application risks.', href: 'https://owasp.org/www-project-top-ten/', kind: 'Guide' },
      { title: 'MITRE ATT&CK', text: 'How real attackers behave, step by step.', href: 'https://attack.mitre.org/', kind: 'Reference' },
      { title: 'CISA resources', text: 'Free cyber hygiene tools and guides.', href: 'https://www.cisa.gov/resources-tools', kind: 'Guide' },
    ],
  },
  'agentic-ai-defence': {
    visual: { kind: 'pipeline', caption: 'An alert moves through investigation agents; the containment step waits for a person to approve.' },
    builds: [
      { icon: 'radar', title: 'A triage agent', text: 'Reads raw alerts and decides which ones matter.' },
      { icon: 'search', title: 'An investigation agent', text: 'Gathers evidence, checks threat intelligence and writes the timeline.' },
      { icon: 'lock', title: 'A guarded responder', text: 'Proposes containment and waits for human approval.' },
    ],
    gallery: [{ src: S('ai-talk'), caption: 'AI sessions at Pearl Tech Hub' }, { src: S('ai-tool-demo'), caption: 'Showing AI tools in action' }, { src: S('field-talk'), caption: 'Talking a solution through' }],
    materials: [
      { title: 'MITRE ATT&CK', text: 'The map of attacker techniques agents reason over.', href: 'https://attack.mitre.org/', kind: 'Reference' },
      { title: 'OWASP Top 10 for LLM apps', text: 'Prompt injection and other agent risks.', href: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/', kind: 'Guide' },
      { title: 'Microsoft Learn: Security', text: 'Free security operations modules.', href: 'https://learn.microsoft.com/en-us/training/browse/?terms=security', kind: 'Course' },
    ],
  },
  'ai-agile-project-management': {
    visual: { kind: 'kanban', caption: 'Work moves across the board in short sprints while AI drafts the status report and the burndown falls.' },
    builds: [
      { icon: 'kanban', title: 'A live sprint board', text: 'Backlog, sprint and review for a real project.' },
      { icon: 'chart', title: 'A delivery dashboard', text: 'Burndown, risks and milestones in one view.' },
      { icon: 'spark', title: 'AI-written status reports', text: 'Minutes, summaries and risk registers drafted by AI and checked by you.' },
    ],
    gallery: [{ src: S('team-office'), caption: 'Team planning in Naguru' }, { src: S('marketing-team'), caption: 'A sprint review' }, { src: S('exhibition-crew'), caption: 'Delivering an exhibition as a team' }],
    materials: [
      { title: 'The Scrum Guide', text: 'The official, free definition of Scrum.', href: 'https://scrumguides.org/', kind: 'Guide' },
      { title: 'Microsoft Planner', text: 'Boards for teams on Microsoft 365.', href: 'https://www.microsoft.com/en-us/microsoft-365/planner/microsoft-planner', kind: 'Tool' },
      { title: 'Trello', text: 'A simple, free Kanban board.', href: 'https://trello.com/', kind: 'Tool' },
    ],
  },
  'digital-marketing-automation': {
    visual: { kind: 'funnel', caption: 'Content reaches people, adverts turn attention into leads, and automated replies turn leads into customers.' },
    builds: [
      { icon: 'megaphone', title: 'A content calendar', text: 'A month of posts and short videos made with AI tools.' },
      { icon: 'chart', title: 'A paid campaign', text: 'Meta or TikTok adverts with a budget and a results report.' },
      { icon: 'whatsapp', title: 'An automated follow-up', text: 'WhatsApp and email replies that answer leads in minutes.' },
    ],
    gallery: [{ src: S('marketing-team'), caption: 'Our digital marketing team at work' }, { src: S('team-field'), caption: 'Shooting content on location' }, { src: S('exhibition-lead'), caption: 'Brand presence at an exhibition' }],
    materials: [
      { title: 'Google Skillshop', text: 'Free Google Ads and Analytics courses.', href: 'https://skillshop.withgoogle.com/', kind: 'Course' },
      { title: 'Meta Blueprint', text: 'Free Facebook and Instagram advertising courses.', href: 'https://www.facebookblueprint.com/', kind: 'Course' },
      { title: 'Canva', text: 'The design tool used in class.', href: 'https://www.canva.com/', kind: 'Tool' },
    ],
  },
  'scratch-coding': {
    visual: { kind: 'blocks', caption: 'Blocks snap together and the character on stage follows them: loops, events and conditions you can see.' },
    builds: [
      { icon: 'play', title: 'An animated story', text: 'Characters that talk, move and change scenes.' },
      { icon: 'spark', title: 'A catch game', text: 'Scores, timers and levels with loops and conditions.' },
      { icon: 'brain', title: 'A quiz', text: 'Questions, answers and a final score with variables.' },
    ],
    gallery: [{ src: S('kq-robotics-class'), caption: 'In the computer lab at Kampala Quality' }, { src: S('robotics-lesson'), caption: 'Learning with the class' }, { src: S('robotics-lesson-2'), caption: 'Ideas on the big screen' }],
    materials: [
      { title: 'Scratch editor', text: 'Free, in the browser.', href: 'https://scratch.mit.edu/projects/editor/', kind: 'Tool' },
      { title: 'Scratch ideas', text: 'Tutorials and coding cards.', href: 'https://scratch.mit.edu/ideas', kind: 'Guide' },
      { title: 'Projects & trainings', text: 'Our block-coding projects.', href: '/academy/projects-trainings/', kind: 'Pearl' },
    ],
  },
  'mblock-coding': {
    visual: { kind: 'convert', caption: 'One click turns the blocks into real Python, so learners see exactly how their program is written.' },
    builds: [
      { icon: 'spark', title: 'Rhythm Artist', text: 'Pose recognition turns body movements into music and art.' },
      { icon: 'brain', title: 'Emotion Reader', text: 'Image recognition that reacts to faces.' },
      { icon: 'robot', title: 'A coded robot', text: 'mBot2 driven by blocks first, then by Python.' },
    ],
    gallery: [{ src: '/media/pt/mblock-blocks.webp', caption: 'Blocks and Python side by side in mBlock 5' }, { src: S('kq-ai-slides'), caption: 'How AI learns, in class' }, { src: '/media/pt/one-click-python.webp', caption: 'One-click switch to Python' }],
    materials: [
      { title: 'mBlock (blocks)', text: 'Code with blocks in the browser.', href: 'https://ide.mblock.cc/', kind: 'Tool' },
      { title: 'mBlock Python', text: 'The Python editor for mBlock.', href: 'https://python.mblock.cc/', kind: 'Tool' },
      { title: 'Lesson downloads', text: 'mBot2 lessons and projects.', href: '/academy/projects-trainings/#resources', kind: 'Pearl' },
    ],
  },
  'robotics-automation': {
    visual: { kind: 'robot', caption: 'Sense, plan, act, report: the automation loop every robot in the programme follows.' },
    builds: [
      { icon: 'bolt', title: 'Circuits that work', text: 'LEDs, buttons, buzzers and sensors on a breadboard.' },
      { icon: 'robot', title: 'A line-following car', text: 'Sensors and motors tuned to follow a track.' },
      { icon: 'spark', title: 'The fire-fighting robot', text: 'Finds a flame and puts it out, as shown at St Kizito.' },
    ],
    gallery: [{ src: S('fire-robot'), caption: 'Our fire-fighting robot', clip: '/media/clip/fire-robot.mp4' }, { src: S('robot-bench'), caption: 'Robots on the bench' }, { src: S('exhibition-build'), caption: 'Setting up at the St Kizito exhibition' }, { src: S('explorer-demo'), caption: 'Robotics Explorer next to the real robot', clip: '/media/clip/explorer-demo.mp4' }],
    materials: [
      { title: 'Pearl Virtual Lab: robotics', text: 'Wire and code robots in the browser.', href: '/learn/#robotics', kind: 'Lab' },
      { title: 'Robotics Explorer', text: 'Take our robots apart in 3D.', href: 'https://www.pearltechhub.com/robotics/', kind: 'Pearl' },
      { title: 'Arduino documentation', text: 'The reference for the boards we use.', href: 'https://docs.arduino.cc/', kind: 'Guide' },
    ],
  },
  'ai-for-kids': {
    visual: { kind: 'neural', caption: 'A network looks at pictures, guesses, gets corrected and slowly learns, just as the children explore in class.' },
    builds: [
      { icon: 'brain', title: 'A picture sorter', text: 'Train a model to tell objects apart with a webcam.' },
      { icon: 'spark', title: 'A pose game', text: 'Move your body to control a game.' },
      { icon: 'shield', title: 'Safe AI rules', text: 'What to share, how to check answers, and why AI can be wrong.' },
    ],
    gallery: [{ src: S('kq-ai-slides'), caption: '"How does AI learn?" at Kampala Quality' }, { src: S('ai-class'), caption: 'An AI session', clip: '/media/clip/ai-class.mp4' }, { src: S('ai-class-2'), caption: 'Learning together' }],
    materials: [
      { title: 'Teachable Machine', text: 'Train a model in the browser, free.', href: 'https://teachablemachine.withgoogle.com/', kind: 'Tool' },
      { title: 'Pearl AI course', text: 'AI lessons in the Pearl Virtual Lab.', href: '/learn/#ai', kind: 'Lab' },
      { title: 'mBlock AI extensions', text: 'Face, pose and image recognition blocks.', href: 'https://ide.mblock.cc/', kind: 'Tool' },
    ],
  },
  'python-basics': {
    visual: { kind: 'turtle', caption: 'A few lines of Python and the turtle draws: loops and functions you can watch.' },
    builds: [
      { icon: 'spark', title: 'Turtle art', text: 'Spirals, stars and patterns from loops.' },
      { icon: 'brain', title: 'A quiz game', text: 'Questions, scores and a high-score list.' },
      { icon: 'chart', title: 'A data project', text: 'Collect class data and draw a chart.' },
    ],
    gallery: [{ src: S('ai-class'), caption: 'Coding in class' }, { src: '/media/pt/one-click-python.webp', caption: 'From blocks to Python' }, { src: S('trainer-desk-2'), caption: 'One-to-one help' }],
    materials: [
      { title: 'Python downloads', text: 'Free for every computer.', href: 'https://www.python.org/downloads/', kind: 'Tool' },
      { title: 'Thonny', text: 'A beginner-friendly Python editor.', href: 'https://thonny.org/', kind: 'Tool' },
      { title: 'mBlock Python', text: 'Python with robots and sprites.', href: 'https://python.mblock.cc/', kind: 'Tool' },
    ],
  },
  'it-basics': {
    visual: { kind: 'desktop', caption: 'Files, typing, documents and spreadsheets: confident everyday computing.' },
    builds: [
      { icon: 'layers', title: 'Organised files', text: 'Folders, names and backups that make sense.' },
      { icon: 'chart', title: 'A spreadsheet', text: 'A budget or class list with formulas and a chart.' },
      { icon: 'play', title: 'A presentation', text: 'Slides that tell a clear story.' },
    ],
    gallery: [{ src: S('kq-robotics-class'), caption: 'A school computer lab' }, { src: S('robotics-lesson'), caption: 'Learning on the big screen' }, { src: S('support-desk'), caption: 'Help at the desk' }],
    materials: [
      { title: 'Microsoft 365 training', text: 'Free Word, Excel and PowerPoint videos.', href: 'https://support.microsoft.com/en-us/training', kind: 'Course' },
      { title: 'Typing practice', text: 'Free touch-typing lessons.', href: 'https://www.typing.com/', kind: 'Tool' },
      { title: 'Computer care tips', text: 'Why computers slow down, from our desk.', href: '/insights/why-your-computer-is-slow/', kind: 'Pearl' },
    ],
  },
};

export const sessions = {
  professional: [
    { t: 'Concept', d: 'A short, focused explanation with real examples from our projects.' },
    { t: 'Live build', d: 'The trainer builds it on screen while you follow on your laptop.' },
    { t: 'Lab', d: 'You build your own version, with the trainer at your side.' },
    { t: 'Review', d: 'Show your work, get feedback, and plan the next step of your project.' },
  ],
  young: [
    { t: 'Warm-up', d: 'A quick game or puzzle that wakes up the brain.' },
    { t: 'Learn one idea', d: 'One new idea, shown on the big screen.' },
    { t: 'Build', d: 'Learners make something of their own, in pairs or alone.' },
    { t: 'Show & tell', d: 'Each learner shows what they made and explains how it works.' },
  ],
};
