export type Module = { title: string; points: string[] };
export type Programme = {
  slug: string;
  track: 'professional' | 'young';
  title: string;
  short: string;
  pillars: string[];
  forWho: string;
  intro: string[];
  outcomes: string[];
  modules: Module[];
  tools: string[];
  project: string;
  level: string;
  img: string;
  clip?: string;
  icon: string;
};

export const programmes: Programme[] = [
  // ---------------- professional track (Pearl Tech Hub's seven programmes) ----------------
  {
    slug: 'ai-assisted-coding', track: 'professional', icon: 'code', img: '/media/photo/building-fms.webp',
    title: 'AI-Assisted Coding & Application Development',
    short: 'Build and ship real applications with Python and AI coding assistants at your side.',
    pillars: ['AI-assisted software development', 'Python and application development', 'Building and deploying applications'],
    forWho: 'Beginners who want a first job in software, developers who want to work faster with AI, and teams moving their own tools in-house.',
    intro: [
      'AI writes code quickly. Knowing what to ask for, reading what comes back, testing it and putting it in front of users is still the engineer\'s work. This programme teaches both halves.',
      'It is taught by the team that builds and runs Pearl Schools, the Rhino facility management system and the My Vault custody platform, so every example comes from software that is in production today.',
    ],
    outcomes: [
      'Write, read and debug Python with confidence',
      'Use AI coding assistants to plan, write, explain and test code, and spot when they are wrong',
      'Build a web application with a database, sign-in and an API',
      'Put an application online with a domain, HTTPS and backups',
      'Use Git and GitHub the way software teams do',
    ],
    modules: [
      { title: 'Programming foundations in Python', points: ['Variables, data types, conditions and loops', 'Functions, modules and files', 'Errors, debugging and reading tracebacks'] },
      { title: 'Working with AI coding assistants', points: ['Prompting for code: context, constraints, examples', 'Reviewing AI output: correctness, security, style', 'Tests first: letting AI write tests you can trust'] },
      { title: 'Building applications', points: ['Web apps: routes, templates, forms', 'Databases: tables, queries, migrations', 'APIs: designing, calling and documenting them', 'Sign-in, roles and protecting user data'] },
      { title: 'Shipping to users', points: ['Git, branches and pull requests', 'Deploying to a server or cloud platform', 'Domains, HTTPS, monitoring and backups'] },
    ],
    tools: ['Python', 'VS Code', 'Git & GitHub', 'AI coding assistants', 'SQL databases', 'Linux servers'],
    project: 'A working web application of your own, online at its own address, with sign-in and a database.',
    level: 'Beginner to intermediate',
  },
  {
    slug: 'enterprise-ai-agents', track: 'professional', icon: 'agents', img: '/media/photo/office-work.webp',
    title: 'Enterprise AI & Cloud Multi-Agent Integration & Automation Solutions',
    short: 'Design AI agents that work together and plug them into the systems a business already runs.',
    pillars: ['AI agents and multi-agent systems', 'Enterprise AI integration', 'Workflow automation'],
    forWho: 'Developers, IT staff and operations leads who need AI to do real work inside their organisation, not only answer chat questions.',
    intro: [
      'An AI agent plans, calls tools, checks its own results and hands work to other agents. Built well, agents can run reports, sort requests, draft replies and update records across a company\'s systems.',
      'This programme shows how to design, connect and govern them safely: which tasks to give an agent, how to give it access to data without giving away the keys, and how to keep a person in charge.',
    ],
    outcomes: [
      'Explain how large language models, tools and agents fit together',
      'Build single agents and teams of agents that split up a task',
      'Connect agents to email, documents, databases and business APIs',
      'Automate a full workflow end to end, with approvals where they matter',
      'Set guard rails: permissions, logging, cost limits and human review',
    ],
    modules: [
      { title: 'How AI agents work', points: ['Models, prompts, context and memory', 'Tools and function calling', 'Planning, acting and self-checking loops'] },
      { title: 'Multi-agent systems', points: ['Roles, hand-offs and supervisors', 'Shared state and messaging between agents', 'When one agent is better than many'] },
      { title: 'Enterprise integration', points: ['Connecting to APIs, databases and documents', 'Retrieval: answering from the company\'s own knowledge', 'Cloud AI services on Azure, AWS and Google Cloud'] },
      { title: 'Workflow automation', points: ['Mapping a business process before automating it', 'Triggers, queues and scheduled jobs', 'Approvals, audit logs and rollback'] },
      { title: 'Running AI safely', points: ['Data protection and access control', 'Testing and evaluating agents', 'Monitoring cost, quality and failures'] },
    ],
    tools: ['LLM APIs', 'Agent frameworks', 'Python', 'Azure AI / AWS / Google Cloud', 'Automation platforms', 'Vector search'],
    project: 'A team of agents that handles one real process from your workplace, with a human approval step and a log of every action.',
    level: 'Intermediate',
  },
  {
    slug: 'cloud-architecture', track: 'professional', icon: 'cloud', img: '/media/photo/desk-sadat.webp',
    title: 'Cloud Computing Architecture & Deployment',
    short: 'Design, deploy and run systems on Microsoft Azure, Amazon Web Services and Google Cloud.',
    pillars: ['Microsoft Azure', 'Amazon Web Services (AWS)', 'Google Cloud Platform (GCP)'],
    forWho: 'IT staff, system administrators and developers moving workloads to the cloud, and anyone preparing for a cloud career or certification.',
    intro: [
      'Most new systems run in the cloud, and many Ugandan organisations are moving theirs there. Doing it well means choosing the right services, keeping costs under control and keeping data safe.',
      'The programme covers the three major platforms side by side, so you learn the ideas once and see how each provider names and prices them.',
    ],
    outcomes: [
      'Explain compute, storage, networking and identity in the cloud',
      'Deploy virtual machines, containers and serverless functions',
      'Design networks with subnets, firewalls and private connections',
      'Set up identity, roles and least-privilege access',
      'Estimate and control monthly cloud costs',
      'Plan a migration from an on-premises server to the cloud',
    ],
    modules: [
      { title: 'Cloud foundations', points: ['Regions, zones and shared responsibility', 'Pricing models and cost alerts', 'Accounts, subscriptions and projects'] },
      { title: 'Microsoft Azure', points: ['Virtual machines and App Service', 'Azure networking and Entra ID', 'Storage, databases and backup'] },
      { title: 'Amazon Web Services', points: ['EC2, S3 and RDS', 'VPCs, security groups and IAM', 'Lambda and managed services'] },
      { title: 'Google Cloud Platform', points: ['Compute Engine and Cloud Run', 'Cloud Storage and Cloud SQL', 'IAM and VPC design'] },
      { title: 'Architecture & deployment', points: ['High availability and disaster recovery', 'Infrastructure as code', 'Containers, CI/CD and monitoring', 'Migration planning'] },
    ],
    tools: ['Microsoft Azure', 'AWS', 'Google Cloud', 'Docker', 'Terraform', 'Linux'],
    project: 'A small production-style system deployed across cloud services, with a network diagram, cost estimate and recovery plan.',
    level: 'Beginner to intermediate',
  },
  {
    slug: 'ai-cybersecurity', track: 'professional', icon: 'shield', img: '/media/photo/trainer-desk.webp',
    title: 'Applied AI in Cybersecurity: Defending Modern Cloud & On-Premises Infrastructures',
    short: 'Use AI to find threats sooner and protect cloud and on-premises systems.',
    pillars: ['AI-powered threat detection', 'Cloud and network security', 'Infrastructure protection'],
    forWho: 'Network and system administrators, IT officers and security staff responsible for keeping an organisation\'s systems safe.',
    intro: [
      'Attacks now arrive faster than people can read the logs. AI helps by spotting unusual behaviour, sorting alerts and suggesting what to do next, but only if the defenders understand both the attacks and the tools.',
      'This programme starts with how real attacks on cloud and on-premises networks work, then shows how to use AI to detect, investigate and stop them.',
    ],
    outcomes: [
      'Recognise common attacks: phishing, ransomware, credential theft, misconfiguration',
      'Harden servers, networks and cloud accounts',
      'Collect and read logs from firewalls, servers and cloud services',
      'Use AI-assisted tools to detect anomalies and prioritise alerts',
      'Write and test an incident response plan',
    ],
    modules: [
      { title: 'Security foundations', points: ['Threats, vulnerabilities and risk', 'The attacker\'s path through a network', 'Identity, passwords and two-step sign-in'] },
      { title: 'Network & infrastructure security', points: ['Firewalls, VPNs and segmentation', 'Server and endpoint hardening', 'Backups that survive ransomware'] },
      { title: 'Cloud security', points: ['Shared responsibility', 'Cloud identity and access mistakes', 'Securing storage, databases and keys'] },
      { title: 'AI-powered detection', points: ['Logs, SIEM and anomaly detection', 'Machine learning for threat detection', 'Using AI assistants to investigate alerts'] },
      { title: 'Response', points: ['Incident response playbooks', 'Evidence, containment and recovery', 'Reporting to management'] },
    ],
    tools: ['Firewalls & VPNs', 'SIEM tools', 'Cloud security centres', 'AI assistants', 'Linux & Windows Server'],
    project: 'A security review of a sample network and cloud account, with detected threats, fixes applied and an incident playbook.',
    level: 'Intermediate',
  },
  {
    slug: 'agentic-ai-defence', track: 'professional', icon: 'radar', img: '/media/photo/ai-talk.webp',
    title: 'Applied Agentic AI Cybersecurity & Defence',
    short: 'Build and supervise autonomous security agents that investigate and respond to threats.',
    pillars: ['Autonomous security agents', 'Threat investigation and response', 'Agentic cloud defence'],
    forWho: 'Security staff and engineers who have the basics and want to put AI agents to work in their security operations.',
    intro: [
      'Agentic AI goes beyond flagging an alert. An agent can gather evidence, check it against threat intelligence, write up what happened and, with permission, contain the threat.',
      'The programme teaches how to build those agents, how to decide what they may do on their own, and how to defend against attackers who use AI too.',
    ],
    outcomes: [
      'Design security agents that triage, investigate and report',
      'Connect agents to logs, threat intelligence and response tools',
      'Set clear limits on what an agent may change without approval',
      'Defend cloud workloads with automated detection and response',
      'Recognise and counter AI-driven attacks, including prompt injection',
    ],
    modules: [
      { title: 'Agentic AI for security', points: ['From automation to autonomy', 'Agent design: goals, tools, limits', 'Human-in-the-loop decisions'] },
      { title: 'Threat investigation', points: ['Automated alert triage', 'Enrichment with threat intelligence', 'Writing the incident timeline'] },
      { title: 'Automated response', points: ['Containment actions and playbooks', 'Approval gates and rollback', 'Measuring time to detect and respond'] },
      { title: 'Agentic cloud defence', points: ['Watching cloud accounts and workloads', 'Fixing misconfigurations automatically', 'Multi-cloud visibility'] },
      { title: 'Attacks on and with AI', points: ['Prompt injection and data leakage', 'Securing your own AI agents', 'AI-generated phishing and malware'] },
    ],
    tools: ['Agent frameworks', 'SIEM / SOAR', 'Threat intelligence feeds', 'Cloud security tools', 'Python'],
    project: 'An investigation agent that takes a raw alert, gathers evidence, recommends an action and waits for a person to approve it.',
    level: 'Intermediate to advanced',
  },
  {
    slug: 'ai-agile-project-management', track: 'professional', icon: 'kanban', img: '/media/photo/team-office.webp',
    title: 'AI Agile Project Management',
    short: 'Deliver projects with Agile and Scrum, and let AI take the paperwork off your desk.',
    pillars: ['AI-assisted project management', 'Agile and Scrum', 'Enterprise project delivery'],
    forWho: 'Project managers, team leads, officers in NGOs and government, and anyone who coordinates work between people and deadlines.',
    intro: [
      'Projects slip because plans go stale, updates get lost and risks are noticed late. Agile methods keep work moving in short, visible steps; AI tools now draft plans, summarise meetings and flag risks automatically.',
      'This programme combines the two, with templates and practice drawn from software, school and infrastructure projects Pearl Tech Hub delivers.',
    ],
    outcomes: [
      'Run Scrum: sprints, backlogs, stand-ups, reviews and retrospectives',
      'Write clear user stories, estimates and acceptance criteria',
      'Use AI to draft plans, status reports, minutes and risk registers',
      'Track delivery with boards, burn-down charts and dashboards',
      'Scale Agile to larger programmes with several teams and suppliers',
    ],
    modules: [
      { title: 'Agile foundations', points: ['Agile values and when to use them', 'Scrum roles, events and artefacts', 'Kanban and flow'] },
      { title: 'Planning & delivery', points: ['Backlogs, user stories and estimation', 'Sprint planning and reviews', 'Managing scope, budget and stakeholders'] },
      { title: 'AI in project management', points: ['AI for plans, reports and meeting notes', 'Forecasting and risk spotting with AI', 'Keeping AI output accurate and confidential'] },
      { title: 'Enterprise delivery', points: ['Multi-team coordination', 'Procurement and supplier management', 'Reporting to boards and funders'] },
    ],
    tools: ['Jira / Trello / Planner', 'Microsoft 365', 'AI assistants', 'Dashboards'],
    project: 'A complete project plan with backlog, sprint plan, risk register and AI-generated status report for a real or sample project.',
    level: 'Beginner to intermediate',
  },
  {
    slug: 'digital-marketing-automation', track: 'professional', icon: 'megaphone', img: '/media/photo/marketing-team.webp',
    title: 'Digital Marketing & Business Automation',
    short: 'Find customers online with AI-powered marketing and automate the work that follows.',
    pillars: ['AI-powered digital marketing', 'Lead generation', 'Business process automation'],
    forWho: 'Business owners, marketers, sales teams and entrepreneurs who want more customers without more hours.',
    intro: [
      'Customers in Uganda find businesses on TikTok, WhatsApp, Facebook and Google. Reaching them takes steady content, clear offers and fast replies, which is exactly where AI and automation help most.',
      'Pearl Tech Hub\'s own marketing team runs this way, and the programme passes on what works: content, adverts, lead capture and the follow-up that turns a message into a sale.',
    ],
    outcomes: [
      'Plan a content calendar and produce posts and short videos with AI tools',
      'Run paid adverts on Meta, TikTok and Google, and read the results',
      'Capture leads with landing pages, forms and WhatsApp',
      'Automate follow-up, reminders and simple customer service',
      'Measure what each campaign brings in',
    ],
    modules: [
      { title: 'Digital marketing foundations', points: ['Audience, offer and message', 'Brand, design and Canva', 'Search and social platforms'] },
      { title: 'AI-powered content', points: ['Writing and design with AI', 'Short video for TikTok and Reels', 'Keeping a consistent brand voice'] },
      { title: 'Lead generation', points: ['Landing pages and forms', 'Paid adverts and targeting', 'WhatsApp Business and chatbots'] },
      { title: 'Business automation', points: ['CRM basics', 'Email and message sequences', 'Connecting apps so data flows on its own'] },
      { title: 'Measuring results', points: ['Analytics and campaign tags', 'Cost per lead and per sale', 'Testing and improving'] },
    ],
    tools: ['Canva', 'Meta & TikTok Ads', 'Google Ads & Analytics', 'WhatsApp Business', 'CRM & automation tools', 'AI writing tools'],
    project: 'A live campaign for a real business: content, advert, landing page and automated follow-up, with a results report.',
    level: 'Beginner to intermediate',
  },

  // ---------------- young learners ----------------
  {
    slug: 'scratch-coding', track: 'young', icon: 'blocks', img: '/media/photo/kq-robotics-class.webp',
    title: 'Coding with Scratch', short: 'Children learn to think like programmers by building games, stories and animations.',
    pillars: ['Block-based programming', 'Games and animations', 'Logical thinking'],
    forWho: 'Children from about age 4 to 15 (P1 to P6 and beyond); no experience needed.',
    intro: [
      'Scratch, from the MIT Media Lab, is the most widely used first programming language for children. Learners drag and snap blocks together and immediately see their characters move, talk and react.',
      'Along the way they learn the real ideas behind all programming: sequences, loops, conditions, events and variables.',
    ],
    outcomes: ['Plan a program before building it', 'Use loops, conditions, events and variables', 'Make games, quizzes and animated stories', 'Find and fix mistakes in their own code', 'Present their project to others'],
    modules: [
      { title: 'Getting started', points: ['Sprites, stages and costumes', 'Motion, looks and sound', 'Events: when this happens, do that'] },
      { title: 'Thinking in code', points: ['Loops and repetition', 'If, then, else', 'Variables and scores'] },
      { title: 'Making games', points: ['Controls and collisions', 'Levels and timers', 'Sharing and presenting'] },
    ],
    tools: ['Scratch 3', 'Laptops or school computers'], project: 'An original game or animated story, shown to classmates and parents.', level: 'Beginner',
  },
  {
    slug: 'mblock-coding', track: 'young', icon: 'spark', img: '/media/photo/kq-ai-slides.webp',
    title: 'mBlock 5 Coding & AI Projects', short: 'From blocks to Python in one click, with AI projects that see faces, poses and emotions.',
    pillars: ['Block-based coding', 'One-click switch to Python', 'AI, IoT and game projects'],
    forWho: 'Learners who know some Scratch, or older beginners ready for hardware, AI and Python.',
    intro: [
      'mBlock 5, from Makeblock, builds on Scratch-style blocks and adds artificial intelligence, Internet of Things and robot control. With one click, learners see the same program written in Python.',
      'Learners build AI projects such as an Emotion Reader, Pose Recognition, Image Recognition and a Rhythm Artist, using machine-learning services built into mBlock.',
    ],
    outcomes: ['Program in blocks and read the matching Python', 'Train simple machine-learning models with a webcam', 'Build AI projects that recognise faces, poses and images', 'Control sensors and robots from code'],
    modules: [
      { title: 'mBlock basics', points: ['From Scratch to mBlock', 'Sprites and devices', 'Blocks to Python in one click'] },
      { title: 'AI projects', points: ['Emotion Reader', 'Pose and motion detection', 'Image recognition and teachable machine'] },
      { title: 'Devices & IoT', points: ['Sensors and outputs', 'Robot control', 'Simple IoT dashboards'] },
    ],
    tools: ['mBlock 5', 'Webcam', 'Makeblock robots and boards'], project: 'An AI project that reacts to the learner\'s face, pose or drawings.', level: 'Beginner to intermediate',
  },
  {
    slug: 'robotics-automation', track: 'young', icon: 'robot', img: '/media/photo/fire-robot.webp',
    title: 'Robotics & Automation', short: 'Wire, build and program real robots, from blinking LEDs to a fire-fighting car.',
    pillars: ['Electronics and circuits', 'Arduino programming', 'Robot cars and arms'],
    forWho: 'Primary and secondary learners, school robotics clubs and beginners of any age.',
    intro: [
      'Robotics brings coding into the real world. Learners wire sensors, motors and lights on a breadboard, write the code and watch their robot respond.',
      'Pearl Tech Hub learners have built a fire-fighting robot that finds a flame and puts it out, and a Bluetooth robotic arm, and shown them at school exhibitions.',
    ],
    outcomes: ['Build safe circuits on a breadboard', 'Program an Arduino to read sensors and drive motors', 'Build robot cars that follow lines and avoid obstacles', 'Work as a team on a design, build and test cycle'],
    modules: [
      { title: 'Electronics first', points: ['LEDs, resistors and buttons', 'Breadboards and safe wiring', 'Measuring with a meter'] },
      { title: 'Programming the board', points: ['Arduino code: setup and loop', 'Sensors: light, distance, flame', 'Motors and servos'] },
      { title: 'Robots', points: ['Line-following and obstacle-avoiding cars', 'Robotic arms', 'Fire-fighting robot challenge'] },
    ],
    tools: ['Arduino Uno', 'Sensors & motors', 'Robot car kits', 'Pearl Virtual Lab'], project: 'A robot that completes a challenge course, presented at a showcase.', level: 'Beginner to intermediate',
  },
  {
    slug: 'ai-for-kids', track: 'young', icon: 'brain', img: '/media/photo/ai-class-2.webp',
    title: 'AI for Kids', short: 'What AI is, how machines learn, and how to use it wisely and safely.',
    pillars: ['How machines learn', 'Hands-on AI projects', 'Safe and responsible AI'],
    forWho: 'Primary and lower secondary learners.',
    intro: [
      'Children already meet AI in phones, games and videos. This programme shows them what is happening behind the screen, with activities and projects they can run themselves.',
      'Learners also learn the rules for using AI safely: what not to share, how to check answers, and why AI can be wrong.',
    ],
    outcomes: ['Explain in their own words how a machine learns from examples', 'Train and test a simple model', 'Use AI tools for learning, safely', 'Spot mistakes and bias in AI answers'],
    modules: [
      { title: 'AI around us', points: ['Robots and AI in daily life', 'How AI learns', 'Types of AI'] },
      { title: 'Make it learn', points: ['Teaching a computer with pictures', 'Recognising sounds and poses', 'Testing what it learned'] },
      { title: 'Using AI well', points: ['Asking good questions', 'Checking answers', 'Privacy and safety'] },
    ],
    tools: ['mBlock 5', 'Teachable machine tools', 'Pearl Virtual Lab AI course'], project: 'A trained model that recognises something from the learner\'s own world.', level: 'Beginner',
  },
  {
    slug: 'python-basics', track: 'young', icon: 'code', img: '/media/photo/ai-class.webp',
    title: 'Python for Young Coders', short: 'The first text-based language: real code, real projects, at a child\'s pace.',
    pillars: ['Text-based coding', 'Problem solving', 'Projects and games'],
    forWho: 'Upper primary and secondary learners who have done block coding.',
    intro: ['Python is used by professional engineers and scientists, and it is readable enough for children. Learners move from blocks to typed code step by step.'],
    outcomes: ['Write and run Python programs', 'Use variables, loops, conditions and functions', 'Build small games and tools', 'Read error messages and fix them'],
    modules: [
      { title: 'First programs', points: ['Printing, input and variables', 'Numbers and text'] },
      { title: 'Logic', points: ['Conditions and loops', 'Functions'] },
      { title: 'Projects', points: ['Quiz game', 'Turtle drawing', 'Simple data projects'] },
    ],
    tools: ['Python', 'mBlock 5 Python mode', 'Thonny / VS Code'], project: 'A Python game or tool of the learner\'s own design.', level: 'Beginner',
  },
  {
    slug: 'it-basics', track: 'young', icon: 'cpu', img: '/media/photo/robotics-lesson.webp',
    title: 'IT Basics & Digital Skills', short: 'Using a computer well: typing, files, the internet, Office and staying safe online.',
    pillars: ['Computer basics', 'Microsoft Office', 'Online safety'],
    forWho: 'Learners of every age who are new to computers, including adults.',
    intro: ['Every other skill on a computer starts here. Learners get comfortable with the keyboard, files, the internet and Microsoft Office, and learn to stay safe online.'],
    outcomes: ['Type, save, find and organise files', 'Write documents, spreadsheets and presentations', 'Search the internet and judge sources', 'Protect passwords and personal information'],
    modules: [
      { title: 'The computer', points: ['Parts of a computer', 'Keyboard and mouse skills', 'Files and folders'] },
      { title: 'Office', points: ['Word', 'Excel', 'PowerPoint', 'Shortcuts that save time'] },
      { title: 'Online', points: ['Email and research', 'Online safety'] },
    ],
    tools: ['Windows', 'Microsoft 365', 'Web browser'], project: 'A short presentation with a document and spreadsheet behind it.', level: 'Beginner',
  },
];

export const shortCourses = [
  { title: 'AI in Everyday Life bootcamp', text: 'What AI can do for your work and studies, with hands-on practice. Our first bootcamp opened at Pearl Tech Hub on 30 January 2026.' },
  { title: 'Prompt engineering', text: 'Best practices for asking AI tools, what ChatGPT can and cannot do, and how language models work.' },
  { title: 'Microsoft 365 & Office productivity', text: 'Word, Excel, Outlook and Teams, with the shortcuts that save hours every week.' },
  { title: 'Graphic design with Canva', text: 'Logos, posters and social posts for your business, from a blank page to a finished design.' },
  { title: 'Computer care & data recovery', text: 'Why computers slow down, how to fix it, scanning for viruses and getting lost files back.' },
  { title: 'Website building', text: 'Plan, build and publish a website for yourself or your business.' },
];
