// The Pearl app family shown in the apps launcher (the grid button in the header).
// To add a new product later (Pearl Identity, Pearl Coach, Pearl Mark …), add one entry here.
export type PearlApp = { id: string; name: string; note: string; href: string; glyph: string; from: string; to: string; mark?: boolean; more?: boolean;
  /** a separate app on this site: open in a new tab, bypassing the client router */
  newTab?: boolean;
  /** the app's own logo (shown as is, like Google's launcher); iconLight = version for the light theme */
  icon?: string; iconLight?: string };

export const apps: PearlApp[] = [
  { id: 'hub', name: 'Pearl Tech Hub', note: 'Home', href: '/', glyph: 'flame', from: '#ffb15c', to: '#ff4d3a', mark: true, icon: '/media/brand/mark-128.png', iconLight: '/media/brand/mark-light-128.png' },
  { id: 'schools', name: 'Pearl Schools', note: 'School management', href: 'https://sms.pearltechhub.com/', glyph: 'cap', from: '#ffc15a', to: '#ff7a1a', icon: '/media/brand/app-schools.png' },
  { id: 'lab', name: 'Virtual Lab', note: 'Science, robotics, AI', href: '/learn/', glyph: 'flask', from: '#5fe6de', to: '#2b7bff' },
  { id: 'explorer', name: 'Robotics Explorer', note: '3D robots + AI guide', href: 'https://www.pearltechhub.com/robotics/', glyph: 'robot', from: '#c08bff', to: '#5b3dff' },
  { id: 'planner', name: 'Lab Planner', note: 'Design a computer lab', href: '/services/computer-labs/planner/', glyph: 'layout', newTab: true, from: '#ffd08a', to: '#ff7a3d' },
  { id: 'verify', name: 'Pearl Verify', note: 'Staff ID & attendance', href: 'https://www.pearltechhub.com/verify/admin.php', glyph: 'shield', from: '#5ff0a8', to: '#0e9f8f' },
  { id: 'academy', name: 'Pearl Academy', note: 'Courses & programmes', href: '/academy/', glyph: 'spark', from: '#ff86a2', to: '#b26bff' },
  { id: 'foundation', name: 'Foundation', note: 'Tech for every school', href: 'https://pearltechfoundation.pearltechhub.com/', glyph: 'heart', from: '#f6dcae', to: '#df8a32', icon: '/media/brand/app-foundation.png' },
  { id: 'guide', name: 'Schools Guide', note: '33 narrated chapters', href: 'https://www.pearltechhub.com/schools/guide/', glyph: 'book', from: '#9fb4ff', to: '#4b5bd6', more: true },
  { id: 'store', name: 'Pricing', note: 'Packages in UGX', href: '/pricing/', glyph: 'tag', from: '#ffd36b', to: '#e0a100', more: true },
  { id: 'insights', name: 'Insights', note: 'News and how-tos', href: '/insights/', glyph: 'news', from: '#8fe3ff', to: '#2f8fd6', more: true },
  { id: 'contact', name: 'Contact', note: 'Talk to us', href: '/contact/', glyph: 'chat', from: '#9af0b8', to: '#1fa463', more: true },
];

export const glyphs: Record<string, string> = {
  cap: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6 11.5V16c0 1.3 2.7 2.8 6 2.8s6-1.5 6-2.8v-4.5"/>',
  flask: '<path d="M9.5 3h5M10 3v6.2L4.8 18.3A1.8 1.8 0 0 0 6.4 21h11.2a1.8 1.8 0 0 0 1.6-2.7L14 9.2V3"/><path d="M7.5 15h9"/>',
  robot: '<rect x="5" y="8" width="14" height="10" rx="3"/><path d="M12 4v4M9 18v2M15 18v2"/><circle cx="9.5" cy="12.8" r="1.2" fill="currentColor"/><circle cx="14.5" cy="12.8" r="1.2" fill="currentColor"/>',
  shield: '<path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 16l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
  news: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M7 9h10M7 12.5h10M7 16h6"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9.5h18M9.5 9.5V21M13 13.5h4.5M13 17h4.5"/>',
  tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/>',
};
