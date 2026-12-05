export type Feature = { title: string; text: string };
export type Product = {
  slug: string;
  name: string;
  kind: string;
  short: string;
  intro: string[];
  url?: string;
  urlLabel?: string;
  ping?: string;
  hero: string;
  heroUrl: string;
  shots: { src: string; caption: string; url?: string }[];
  features: Feature[];
  audiences: { who: string; points: string[] }[];
  facts: string[];
  cta: { label: string; href: string };
  icon: string;
};

export const products: Product[] = [
  {
    slug: 'pearl-schools', name: 'Pearl Schools', kind: 'School management system', icon: 'school',
    short: 'Run a whole school from one place: register, marks, report cards, fees, salaries and a parent portal.',
    intro: [
      'Pearl Schools is the school management system built in Kampala for Ugandan nursery, primary and secondary schools. Admissions, the register, marks and report cards, fees and receipts, salaries, messages and a parent portal sit in one system that staff can learn in an afternoon.',
      'It follows the rules Ugandan schools already work with: D1 to F9 for primary, A to E for O-Level with coursework out of 20 and the exam out of 80, competency-based nursery assessment, NSSF and PAYE on payroll, and mobile money references on every receipt.',
    ],
    url: 'https://sms.pearltechhub.com/', urlLabel: 'sms.pearltechhub.com', ping: 'https://sms.pearltechhub.com/',
    hero: '/media/shot/sms-dashboard-01.webp', heroUrl: 'sms.pearltechhub.com/dashboard',
    shots: [
      { src: '/media/shot/sms-attendance-01.webp', caption: 'The register: everyone starts present, the teacher marks absences', url: 'sms.pearltechhub.com/attendance' },
      { src: '/media/shot/sms-marks-07.webp', caption: 'Marks entry with grades on the Uganda scale', url: 'sms.pearltechhub.com/marks' },
      { src: '/media/shot/sms-payments-06.webp', caption: 'Fee payments by cash, mobile money or bank', url: 'sms.pearltechhub.com/payments' },
      { src: '/media/shot/sms-report-cards-07.webp', caption: 'Report cards with the school badge and grading key', url: 'sms.pearltechhub.com/report-cards' },
      { src: '/media/shot/sms-parent-portal-05.webp', caption: 'Parents follow their own children only', url: 'sms.pearltechhub.com/parent' },
      { src: '/media/shot/sms-salary-04.webp', caption: 'Salaries with NSSF and PAYE worked out', url: 'sms.pearltechhub.com/salary' },
    ],
    features: [
      { title: 'Admissions & records', text: 'Learners, classes, streams, staff and leave, with promotions at the end of the year.' },
      { title: 'The register', text: 'Daily attendance in seconds, with optional absence alerts to parents.' },
      { title: 'Marks & report cards', text: 'Grades worked out on the Uganda scale; report cards printed with badge, conduct and stamp.' },
      { title: 'Fees & receipts', text: 'Fee structures per class and term, numbered receipts, balances carried forward, defaulters lists.' },
      { title: 'Payroll', text: 'Salaries with NSSF and PAYE on the Uganda bands, payslips and the employer\'s report.' },
      { title: 'Messages', text: 'SMS, WhatsApp and email to all parents, one class or one family, from templates.' },
      { title: 'Parent portal', text: 'Attendance, report cards, homework and teacher remarks for their own children.' },
      { title: 'Learn: Pearl Virtual Lab', text: 'Practical science, robotics, AI and maths lessons next to the register and the report card.' },
      { title: 'Security', text: 'Each school kept apart, two-step sign-in, an access log the school can read, encrypted backups.' },
    ],
    audiences: [
      { who: 'Head teacher & admin', points: ['Learners present, staff and fees today', 'Admissions, classes and staff', 'Reports, certificates and ID cards'] },
      { who: 'Bursar', points: ['Fee structures per class and term', 'Receipts, balances and defaulters', 'Salaries, income and expenses'] },
      { who: 'Teacher', points: ['Today\'s lessons from the timetable', 'The register and marks entry', 'Homework, tests and conduct'] },
      { who: 'Parent', points: ['Attendance for the last 30 days', 'Report cards to view and download', 'Homework and daily progress'] },
    ],
    facts: ['Nursery, Primary P1–P7, O-Level S1–S4, A-Level S5–S6', 'Day and boarding, combined schools', '33 narrated user-guide chapters', 'Live at sms.pearltechhub.com'],
    cta: { label: 'Request a free demo', href: 'https://www.pearltechhub.com/schools/#demo' },
  },
  {
    slug: 'virtual-lab', name: 'Pearl Virtual Lab', kind: 'E-learning platform', icon: 'lab',
    short: 'Hands-on science, robotics, AI and mathematics in the browser, following the national curriculum.',
    intro: [
      'The Pearl Virtual Lab is where learners do the practical work most schools cannot afford to equip: wiring real electronic parts hole by hole, coding robots, carrying out chemistry practicals on a 3D bench and learning mathematics from Pearl, a virtual teacher who writes on the board and talks them through each step.',
      'Every part sits at its real position, every reading comes from the real circuit or reaction, and the learner\'s own code runs on the virtual board. It works on school computers and phones, even offline, and a teacher dashboard shows where the class is getting stuck. We are growing it to cover every subject in the national curriculum, practical and theory.',
    ],
    hero: '/media/shot/lab-robotic-arm-3d.webp', heroUrl: 'lab.pearltechhub.com/robotics',
    shots: [
      { src: '/media/shot/lab-first-circuit-3d.webp', caption: 'Electronics: wire a first circuit on a real-size breadboard', url: 'lab.pearltechhub.com/electronics' },
      { src: '/media/shot/lab-line-follower.webp', caption: 'Robot cars: line followers and obstacle avoiders driven by the learner\'s code', url: 'lab.pearltechhub.com/robotics' },
      { src: '/media/shot/lab-titration.webp', caption: 'Chemistry: titrations recorded like the practical paper', url: 'lab.pearltechhub.com/practical' },
      { src: '/media/shot/lab-flame-tests.webp', caption: 'Flame tests, precipitates and gases, worked out by real chemistry', url: 'lab.pearltechhub.com/practical' },
      { src: '/media/shot/lab-maths-board.webp', caption: 'Mathematics: Pearl teaches at the board, then marks typed answers', url: 'lab.pearltechhub.com/maths' },
      { src: '/media/shot/lab-ai-lab.webp', caption: 'The AI course: working with AI, with a certificate', url: 'lab.pearltechhub.com/ai' },
      { src: '/media/shot/lab-teacher-dashboard.webp', caption: 'Teacher dashboard: progress, where the class gets stuck, reports', url: 'lab.pearltechhub.com/teacher' },
      { src: '/media/shot/lab-workbench.webp', caption: 'Workbench: design your own circuit and code it', url: 'lab.pearltechhub.com/build' },
    ],
    features: [
      { title: 'Electronics', text: 'Circuits, meters and Ohm\'s law with a real 6 V battery model; LEDs light only when the circuit is complete.' },
      { title: 'Arduino & robotics', text: 'The learner\'s Arduino sketch runs live: LEDs, buttons, sensors, servos, LCDs, ultrasonic distance and buzzers.' },
      { title: 'Robot cars', text: 'Line followers, edge-avoiding, obstacle-avoiding and fire-fighting robots on tracks and arenas.' },
      { title: 'Robotic arm', text: 'A four-servo arm controlled from a phone over Bluetooth, picking and placing blocks.' },
      { title: 'Blocks or code', text: 'Young learners use blocks; older learners write C. Both run the same robot.' },
      { title: 'Chemistry practicals', text: '20 practicals for O and A-Level: titration, salts, gases, rates, redox, Hess\'s law and organic tests.' },
      { title: 'Mathematics', text: 'All 27 A-Level topics with Pearl the teacher, and O-Level topics growing, each with practice that marks itself.' },
      { title: 'AI course', text: 'Eleven modules on working with AI, a bonus module on the story of AI, and a certificate at the end.' },
      { title: 'For teachers', text: 'Class progress, printable learner reports, CSV for Excel and an offline mode for labs without internet.' },
    ],
    audiences: [
      { who: 'Learners', points: ['Practical work on any computer or phone', 'Their own name, progress and certificate', 'Explanations read aloud'] },
      { who: 'Teachers', points: ['Ready practicals and lessons', 'See who is stuck and where', 'Printable reports'] },
      { who: 'Schools', points: ['A science lab without the consumables', 'Works offline', 'Built into Pearl Schools'] },
    ],
    facts: ['Follows the NCDC curriculum', 'O-Level and A-Level', 'Electronics, robotics, AI, mathematics, chemistry', 'Works offline'],
    cta: { label: 'Ask for school access', href: '/contact/?topic=virtual-lab' },
  },
  {
    slug: 'robotics-explorer', name: 'Robotics Explorer', kind: 'Interactive 3D exhibit', icon: 'robot',
    short: 'Meet Pearl\'s robots in 3D, take them apart and ask Pearl, the AI guide, how each part works.',
    intro: [
      'Robotics Explorer lets anyone explore the robots built by the Pearl Tech Hub team: an autonomous Fire-Fighting & Hazard Robot and a Bluetooth-controlled Robotic Arm. Visitors turn them around, take them apart, touch any part and ask Pearl about it by voice.',
      'It runs in a browser and on touch-screen kiosks at exhibitions, where it has introduced parents and learners to robotics at St Kizito High School.',
    ],
    url: 'https://www.pearltechhub.com/robotics/', urlLabel: 'pearltechhub.com/robotics', ping: 'https://www.pearltechhub.com/robotics/',
    hero: '/media/shot/robotics-full.webp', heroUrl: 'pearltechhub.com/robotics',
    shots: [
      { src: '/media/photo/explorer-demo.webp', caption: 'The Hazard Robot in 3D, next to the real robot on the bench' },
      { src: '/media/photo/robot-bench.webp', caption: 'The real robots the 3D models are measured from' },
    ],
    features: [
      { title: 'Take it apart', text: 'Explode the robot into its parts and put it back together.' },
      { title: 'Touch any part', text: 'Every sensor, motor and board explains what it does and how it is wired.' },
      { title: 'Ask Pearl', text: 'An AI guide answers spoken questions about the robots.' },
      { title: 'Made for kiosks', text: 'Works on touch screens at exhibitions and open days.' },
    ],
    audiences: [
      { who: 'Schools', points: ['A robotics introduction before the first lesson', 'Open days and exhibitions'] },
      { who: 'Visitors', points: ['See how a robot works without tools', 'Ask questions by voice'] },
    ],
    facts: ['Runs in the browser', 'Touch-screen kiosk mode', 'Voice questions'],
    cta: { label: 'Launch Robotics Explorer', href: 'https://www.pearltechhub.com/robotics/' },
  },
  {
    slug: 'pearl-verify', name: 'Pearl Verify', kind: 'Staff ID & attendance', icon: 'qr',
    short: 'Staff ID cards that anyone can check with a QR code, plus attendance for staff and school clubs.',
    intro: [
      'Pearl Verify issues printed staff ID cards with a QR code. Scanning the code opens a page that confirms the person really works for the organisation, so a fake card is caught at the gate.',
      'The same system records attendance for staff and for school clubs, and produces reports and PDF registers. It runs Pearl Tech Hub\'s own staff portal.',
    ],
    hero: '/media/shot/verify.webp', heroUrl: 'pearltechhub.com/verify',
    shots: [],
    features: [
      { title: 'ID cards', text: 'Printed cards with photo, role and a QR code.' },
      { title: 'Verify by scan', text: 'Any phone camera checks the card against the live record.' },
      { title: 'Attendance', text: 'Daily registers for staff and club sessions.' },
      { title: 'Reports', text: 'Attendance reports and PDF registers for management.' },
    ],
    audiences: [
      { who: 'Organisations', points: ['Stop fake staff IDs', 'Know who attended'] },
      { who: 'Schools', points: ['Club and activity attendance', 'Staff cards'] },
    ],
    facts: ['QR verification', 'Attendance and reports', 'Runs Pearl Tech Hub\'s staff portal'],
    cta: { label: 'Talk to us about Pearl Verify', href: '/contact/?topic=verify' },
  },
];
