/**
 * Guide prices in Uganda shillings (UGX), set at typical Kampala market rates for 2026.
 * They are "from" prices: the final quote follows a short call. Change them here; the pricing page,
 * the websites and software pages and the contact form all read this file.
 */
export type Plan = {
  id: string;
  name: string;
  tagline: string;
  price?: number;          // UGX; leave out for "Let's talk"
  unit?: string;           // e.g. 'one-off', 'per learner / term'
  extra?: string;          // a second price line, e.g. setup or yearly support
  time?: string;           // delivery time
  popular?: boolean;
  features: string[];
  cta?: string;
};

export const websitePlans: Plan[] = [
  {
    id: 'web-starter', name: 'Starter', tagline: 'A professional first presence: one to three pages.',
    price: 750_000, unit: 'one-off', time: '1 week',
    features: ['Up to 3 pages, mobile-first', 'Contact form with spam protection', 'WhatsApp and call buttons', 'Google Maps and Business Profile', 'Domain and hosting set up (first year included)', 'Basic search-engine set-up'],
  },
  {
    id: 'web-business', name: 'Business', tagline: 'A complete company website that brings in enquiries.',
    price: 1_800_000, unit: 'one-off', time: '2–3 weeks', popular: true,
    features: ['Up to 10 pages', 'Services, team, gallery and news', 'Content you can update yourself', 'Business email set-up (up to 5 addresses)', 'Search-engine optimisation and sharing previews', 'Speed and security hardening', '3 months of free support'],
  },
  {
    id: 'web-premium', name: 'Premium & interactive', tagline: 'A signature site with motion, 3D and custom design.',
    price: 4_500_000, unit: 'one-off', time: '4–6 weeks',
    features: ['Custom design and brand direction', 'Scroll animations and interactive 3D', 'Two or more languages', 'Client sign-in area', 'Analytics and campaign landing pages', 'Photography and video guidance', '6 months of support'],
  },
  {
    id: 'web-shop', name: 'E-commerce', tagline: 'Sell online with mobile money and cards.',
    price: 5_500_000, unit: 'one-off', time: '4–6 weeks',
    features: ['Product catalogue, cart and checkout', 'MTN MoMo, Airtel Money and card payments', 'Order and stock dashboard', 'Delivery zones and fees', 'Customer accounts and receipts', 'Training for your team'],
  },
];

export const websiteExtras = [
  { name: 'Hosting, security and updates', price: 450_000, unit: 'per year' },
  { name: 'Monthly content updates', price: 150_000, unit: 'per month' },
  { name: 'Extra page', price: 120_000, unit: 'per page' },
  { name: 'Logo and brand kit', price: 350_000, unit: 'one-off' },
];

export const systemPlans: Plan[] = [
  {
    id: 'sys-school', name: 'School management (Pearl Schools)', tagline: 'Register, marks, report cards, fees, payroll and a parent portal.',
    price: 4_000, unit: 'per learner / term', extra: 'Setup and training from UGX 1,500,000', popular: true,
    features: ['Nursery, primary and secondary', 'Uganda grading and report cards', 'Fees, receipts and defaulters', 'Payroll with NSSF and PAYE', 'SMS, WhatsApp and email to parents', 'Pearl Virtual Lab included'],
  },
  {
    id: 'sys-clinic', name: 'Clinic & hospital (HIMS)', tagline: 'Patients, consultations, laboratory and billing in one record.',
    price: 7_000_000, unit: 'setup', extra: 'Support from UGX 500,000 per month',
    features: ['Patient registration and history', 'Doctor consultations and orders', 'Laboratory results', 'Pharmacy and billing', 'Role-based sign-in by department', 'Daily backups'],
  },
  {
    id: 'sys-pos', name: 'Point of sale & inventory', tagline: 'Sales, stock and branches for shops, pharmacies and restaurants.',
    price: 2_500_000, unit: 'setup', extra: 'Support from UGX 200,000 per month',
    features: ['Fast checkout with receipts', 'Stock levels and reorder alerts', 'Several branches and users', 'Mobile money records', 'Daily sales reports', 'Works on tablet or PC'],
  },
  {
    id: 'sys-hr', name: 'HR & payroll', tagline: 'Staff records, leave, attendance and payslips.',
    price: 3_000_000, unit: 'setup', extra: 'Support from UGX 250,000 per month',
    features: ['Staff records and contracts', 'Leave and attendance', 'Payroll with NSSF and PAYE', 'Payslips by email', 'Statutory reports', 'Self-service for staff'],
  },
  {
    id: 'sys-facility', name: 'Facility & asset management', tagline: 'Assets, maintenance, utilities and contractors.',
    price: 5_000_000, unit: 'setup', extra: 'Support from UGX 400,000 per month',
    features: ['Asset register', 'Maintenance work orders', 'Utilities tracking', 'Vendors and contracts', 'Dashboards and alerts', 'Installable on phones'],
  },
  {
    id: 'sys-verify', name: 'Staff ID & attendance (Pearl Verify)', tagline: 'QR staff cards anyone can check, plus attendance.',
    price: 1_200_000, unit: 'setup', extra: 'Hosting from UGX 300,000 per year',
    features: ['Printed ID cards with QR code', 'Verification page by phone camera', 'Staff and club attendance', 'PDF registers and reports'],
  },
];

export const custom: Plan = {
  id: 'custom', name: 'Custom software', tagline: 'ERP, CRM, mobile apps, portals, AI agents and integrations built around how you work.',
  features: ['Discovery workshop with your team', 'Fixed-price phases you approve one by one', 'Web, mobile and AI', 'Hosting, training and support'],
  cta: 'Tell us what it must do',
};

export const ugx = (n: number) => 'UGX ' + n.toLocaleString('en-US');
