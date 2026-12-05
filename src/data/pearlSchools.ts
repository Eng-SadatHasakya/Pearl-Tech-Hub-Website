// Pearl Schools: everything on the product page comes from the real system, its user guide and the live /schools/ page.
const sh = (n: string) => `/media/shot/sms-${n}.webp`;

export const pillars = [
  {
    id: 'admin', name: 'Admin & Results', tag: 'Run the school', img: sh('dashboard-01'), url: 'sms.pearltechhub.com/dashboard',
    text: 'The whole school on one dashboard: admissions, classes, staff, the register, marks, report cards and results analysis, with the Uganda grading worked out for you.',
    points: ['Admissions and student records', 'Daily register with absence alerts', 'Marks entry with automatic grades', 'Report cards, results analysis and promotions', 'Timetables, ID cards, certificates'],
  },
  {
    id: 'finance', name: 'Finance', tag: 'Every shilling accounted for', img: sh('payments-06'), url: 'sms.pearltechhub.com/payments',
    text: 'Fee structures per class and term, numbered receipts for cash, mobile money or bank, live balances and defaulters, salaries with NSSF and PAYE, and the school\'s income and expenses.',
    points: ['Fee structures per class and term', 'Receipts with the mobile money reference', 'Balances, defaulters and reminders', 'Payroll with NSSF and PAYE', 'Income, expenses and statements'],
  },
  {
    id: 'learn', name: 'Learn', tag: 'Powered by the Pearl Virtual Lab', img: '/media/shot/lab-robotic-arm-3d.webp', url: 'lab.pearltechhub.com',
    text: 'Homework and holiday packages, question banks with an AI assistant, live classes, and the Pearl Virtual Lab: robotics, electronics, chemistry practicals, A-Level Maths and an AI course in 3D.',
    points: ['Homework parents can see', 'Question banks and printed exam papers', 'Live classes and meetings', 'Pearl Virtual Lab practicals', 'Follows the NCDC curriculum'],
  },
];

export const day = [
  { time: '07:45', title: 'The register', text: 'Everyone starts as present. The class teacher marks who is absent or late, and the counts update as they go.', img: sh('attendance-01'), url: 'sms.pearltechhub.com/attendance' },
  { time: '10:30', title: 'Marks and grades', text: 'Marks go in subject by subject. Grades appear next to each mark on the Uganda scale.', img: sh('marks-07'), url: 'sms.pearltechhub.com/marks' },
  { time: '12:15', title: 'A fee payment', text: 'The bursar records cash, mobile money or bank payments against the exact fee items, with the reference.', img: sh('payments-06'), url: 'sms.pearltechhub.com/payments' },
  { time: '14:00', title: 'Who still owes', text: 'Balances are always current. Print the list, carry balances forward, or remind those parents.', img: sh('defaulters-02'), url: 'sms.pearltechhub.com/defaulters' },
  { time: '16:30', title: 'A message home', text: 'SMS, email or WhatsApp to all parents, one class or one family, from ready-made templates.', img: sh('communications-06'), url: 'sms.pearltechhub.com/communications' },
  { time: 'Term end', title: 'Report cards', text: 'Printed with the school badge, every subject, conduct, attendance, the grading key and the stamp.', img: sh('report-cards-07'), url: 'sms.pearltechhub.com/report-cards' },
  { time: '20:00', title: 'The parent at home', text: 'Parents sign in to follow their own children: attendance, conduct, report cards and homework.', img: sh('parent-portal-05'), url: 'sms.pearltechhub.com/parent' },
];

export const roles = [
  { id: 'admin', who: 'Head teacher & admin', line: 'The whole school, today', img: sh('dashboard-01'), points: ['Learners present, staff and fees today', 'Admissions, classes, staff and leave', 'Promotions at the end of the year', 'Reports, certificates and ID cards', 'User accounts and the access log'] },
  { id: 'bursar', who: 'Bursar', line: 'Every shilling accounted for', img: sh('fee-structures-02'), points: ['Fee structures per class and term', 'Numbered receipts, balances, defaulters', 'Salaries with NSSF and PAYE', 'Income, expenses and statements', 'Fee reminders to parents'] },
  { id: 'teacher', who: 'Teacher', line: 'My classes and lessons', img: sh('tests-conduct-02'), points: ['Today\'s lessons from the timetable', 'The register and marks entry', 'Homework, tests and conduct', 'Question banks and live classes', 'Results analysis for my class'] },
  { id: 'parent', who: 'Parent', line: 'Their own children only', img: sh('parent-portal-02'), points: ['Attendance for the last 30 days', 'Report cards to view and download', 'Teacher\'s remarks and conduct', 'Homework and daily progress', 'Messages from the school'] },
];

export const finance = [
  { title: 'Fees collected today', text: 'The dashboard shows what came in today, and the financial report shows the whole term.' },
  { title: 'Easy receipting', text: 'Record cash, mobile money or bank against the exact fee items and print a numbered receipt.' },
  { title: 'Defaulters and reminders', text: 'Live balances, a printable defaulters list and SMS or WhatsApp reminders to those parents.' },
  { title: 'Payroll', text: 'Salaries with NSSF and PAYE on the Uganda bands, payslips and the employer\'s obligations report.' },
  { title: 'Income and expenses', text: 'Every shilling in and out, with the account statement ready for the board.' },
  { title: 'Balances carried forward', text: 'Carry unpaid balances into the next term so nothing is forgotten.' },
];

export const grading = {
  primary: [['D1', '90–100%'], ['D2', '85–89%'], ['D3', '80–84%'], ['C4', '75–79%'], ['C5', '70–74%'], ['C6', '65–69%'], ['P7', '60–64%'], ['P8', '55–59%'], ['F9', 'below 55%']],
  olevel: [['A', '80–100%'], ['B', '70–79%'], ['C', '60–69%'], ['D', '50–59%'], ['E', 'below 50%']],
};

export const chapters: { title: string; modules: { n: number; title: string; who: string; text: string }[] }[] = [
  { title: 'Getting started', modules: [
    { n: 1, title: 'Signing in', who: 'Everyone', text: 'Open Pearl Schools, choose who you are, and sign in safely.' },
    { n: 2, title: 'Finding your way around', who: 'Everyone', text: 'The dashboard, the menu, search, notifications and your account menu.' },
    { n: 3, title: 'Profile, password and two-step sign-in', who: 'Everyone', text: 'Keep your details up to date and protect your account with a second step.' },
  ] },
  { title: 'Setting up your school', modules: [
    { n: 4, title: 'School settings and branding', who: 'Admin', text: 'Logo, colours, contacts, rules, grading scale, bank accounts, signatures and stamp.' },
    { n: 5, title: 'Academic years and terms', who: 'Admin', text: 'Create the school year, its three terms, the current term and the promotion term.' },
    { n: 6, title: 'Classes, streams and subjects', who: 'Admin', text: 'Add classes and streams, set the class teacher, and choose each class\'s subjects.' },
    { n: 7, title: 'Staff, departments and leave', who: 'Admin', text: 'Add employees, organise departments and handle leave requests.' },
    { n: 8, title: 'User accounts and the access log', who: 'Admin', text: 'Who can sign in, password resets, switching accounts off, and the access log.' },
  ] },
  { title: 'Students and parents', modules: [
    { n: 9, title: 'Admitting a new student', who: 'Admin', text: 'Register a learner, put them in a class and link their parent or guardian.' },
    { n: 10, title: 'Finding and updating records', who: 'Admin · Teacher', text: 'Search, open a profile, print documents, edit details and import many learners.' },
    { n: 11, title: 'Parents and their portal logins', who: 'Admin', text: 'Add a parent, link their children and give them a login to the parent portal.' },
    { n: 12, title: 'Student and staff ID cards', who: 'Admin', text: 'Print one card or a whole class, ready to cut and laminate.' },
  ] },
  { title: 'Teaching and learning', modules: [
    { n: 13, title: 'Taking the register', who: 'Teacher · Admin', text: 'Present, absent, late or excused each morning, and attendance over time.' },
    { n: 14, title: 'Entering marks', who: 'Teacher · Admin', text: 'Type each learner\'s marks; Pearl Schools works out the grades.' },
    { n: 15, title: 'Class tests and conduct', who: 'Teacher', text: 'Record short tests and rate each learner\'s conduct for the report card.' },
    { n: 16, title: 'Secondary schools', who: 'Teacher · Admin', text: 'S1 to S6, O-Level grades A to E, coursework plus exam.' },
    { n: 17, title: 'Report cards', who: 'Admin · Teacher', text: 'Results, the head teacher\'s comment and the printed report card.' },
    { n: 18, title: 'Exam periods and results analysis', who: 'Admin · Teacher', text: 'Beginning, mid and end of term exams, pass rates and grade distribution.' },
    { n: 19, title: 'Promoting learners', who: 'Admin', text: 'Recommendations for who goes up a class, checked and confirmed.' },
    { n: 20, title: 'The timetable', who: 'Admin · Teacher', text: 'Each class\'s week, each teacher\'s week, and the exam timetable.' },
    { n: 21, title: 'Posting homework', who: 'Teacher', text: 'Homework or a holiday package for a class; parents see it in their portal.' },
    { n: 22, title: 'Question banks and exam papers', who: 'Teacher · Admin', text: 'Question banks, the shared library, the AI assistant and printed papers.' },
    { n: 23, title: 'Learn and the AI teacher assistant', who: 'Teacher', text: 'Lessons and quizzes that follow the syllabus, now powered by the Pearl Virtual Lab.' },
    { n: 24, title: 'Live classes and online meetings', who: 'Teacher · Admin', text: 'Schedule a live class or meeting and share it with the class.' },
  ] },
  { title: 'Fees and finance', modules: [
    { n: 25, title: 'Setting the fees', who: 'Bursar', text: 'Tuition, boarding, transport, meals and more, per class and term.' },
    { n: 26, title: 'Recording a payment and a receipt', who: 'Bursar', text: 'Cash, mobile money or bank against the fee items, with a numbered receipt.' },
    { n: 27, title: 'Balances, defaulters and the financial report', who: 'Bursar · Admin', text: 'Current balances, the defaulters list and the term\'s financial report.' },
    { n: 28, title: 'Paying staff salaries', who: 'Bursar', text: 'Salaries with NSSF and PAYE worked out, and payslips.' },
    { n: 29, title: 'Income, expenses and the statement', who: 'Bursar', text: 'Record income and expenses and print the account statement.' },
  ] },
  { title: 'Communication and records', modules: [
    { n: 30, title: 'SMS, email and WhatsApp messages', who: 'Admin', text: 'All parents, one class or one family, from ready-made templates.' },
    { n: 31, title: 'Reports and certificates', who: 'Admin', text: 'Lists of students, parents, fees and staff; certificates and letters.' },
  ] },
  { title: 'For parents', modules: [
    { n: 32, title: 'The parent portal', who: 'Parent', text: 'Attendance, conduct, report cards, lessons, tests and daily progress.' },
  ] },
  { title: 'For Pearl Tech Hub', modules: [
    { n: 33, title: 'Onboarding a new school', who: 'Pearl Tech Hub', text: 'Add a school to the network and support it from inside.' },
  ] },
];

export const why = [
  { icon: 'users', title: 'We come to your school', text: 'Setup and training on site for the head teacher, bursar and teachers, each on their own tasks.' },
  { icon: 'support', title: 'A local team on call', text: 'Built and supported in Kampala by people who know Ugandan schools, not a ticket number.' },
  { icon: 'cloud', title: 'Hosted and backed up', text: 'Runs online with encrypted backups, the key kept offline, so a broken computer never loses your records.' },
  { icon: 'check', title: 'No tech skills needed', text: 'Staff learn it in an afternoon, with a narrated guide of 33 chapters to go back to.' },
  { icon: 'layers', title: 'Bring your records', text: 'Learner, parent and staff lists imported from CSV, every row checked before it is saved.' },
  { icon: 'globe', title: 'Opens anywhere', text: 'Any modern browser, at school or at home. Parents sign in to follow their own children.' },
];

export const security = [
  { title: 'Each school apart', text: 'Every school\'s data is kept separate from every other school\'s, checked on every request.' },
  { title: 'Two-step sign-in', text: 'A code from a phone app on top of the password, and lock-out after repeated failed tries.' },
  { title: 'An access log you can read', text: 'Every time Pearl Tech Hub support opens your school\'s data, and why, is listed for you.' },
  { title: 'Encrypted backups', text: 'Backups are encrypted, with the key kept offline. Uploaded files are private.' },
];

export const steps = [
  { title: 'Request a demo', text: 'Tell us about your school. We reply within two working days.' },
  { title: 'We set up your school', text: 'Classes, streams, subjects and fees, with your learner, parent and staff lists brought in.' },
  { title: 'Your staff are shown how', text: 'Head teacher, bursar and teachers, each on their own tasks, with the guide to go back to.' },
  { title: 'We stay on call', text: 'A local team answers when something is unclear.' },
];

export const faq = [
  ['Which schools can use Pearl Schools?', 'Nursery, primary, secondary and combined schools, day or boarding. Classes, subjects and fee options follow the school type, so a primary school never sees secondary-only choices.'],
  ['Does it follow the Ugandan curriculum and grading?', 'Yes. Primary uses D1 to F9. O-Level uses A to E with 20% coursework and 80% exam, with the official grade descriptors on report cards. Nursery uses competency-based assessment with no exam marks. A school can also choose the Cambridge International curriculum.'],
  ['Is each school\'s data kept separate?', 'Yes. Every school\'s records are kept apart. Staff only see their own school and parents only see their own children. Passwords are stored hashed, repeated failed sign-ins are blocked, two-step sign-in is available, and uploaded files are private.'],
  ['How do parents get access?', 'The school creates a parent login from the Parents page and hands over a temporary password, which the parent can change. Parents then see attendance, conduct, report cards, daily progress and homework for their own children.'],
  ['Can we bring in our existing records?', 'Student, parent and staff lists can be imported from CSV files. There is a template to download, and every row is checked before anything is saved.'],
  ['How do SMS and email messages work?', 'Messages are sent through Africa\'s Talking (SMS and WhatsApp) and Brevo (email) once your school is set up. You choose who receives each message, and automatic absence alerts are optional.'],
  ['What is happening to Learn?', 'The Learn module is becoming the Pearl Virtual Lab: robotics, electronics, chemistry practicals, A-Level Maths and an AI course, in 3D, in the browser.'],
  ['Does it work on a phone?', 'It opens in any modern browser. The staff screens are designed for laptops and desktops today, and we are improving them for phones.'],
  ['How do we get started, and what does it cost?', 'Send a demo request. We reply within two working days, set up your school with its classes and subjects, and agree pricing for your school\'s size. Guide prices are on our pricing page.'],
];
