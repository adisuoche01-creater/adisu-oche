export type ProjectCategory = 'Android' | 'Web App' | 'Database';

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  featured?: boolean;
  image?: string;
  accentGradient: [string, string];
  symbolType: 'clearance' | 'library' | 'school' | 'bank' | 'hotel' | 'pharmacy' | 'hospital' | 'university' | 'employee';
  stack: string[];
}

export interface SkillItem {
  name: string;
  level: number;
}

export type SkillCategoryKey = 'languages' | 'frontend' | 'tools' | 'core';

export interface SkillCategoryData {
  key: SkillCategoryKey;
  items: SkillItem[];
}

export interface CertificateItem {
  id: string;
  year: string;
  image: string;
}

export const PROFILE = {
  fullName: 'Adisu Oche Zemedkun',
  shortName: 'Adisu Oche',
  initials: 'AO',
  email: 'adisuoche01@gmail.com',
  phoneDisplay: '+251 930 156 102',
  phoneRaw: '+251930156102',
  location: 'Wolaita Sodo, Ethiopia',
  cgpa: '3.33 / 4.0',
  portraitSrc: '/assets/portfolio/portrait.jpg',
  qrSrc: '/assets/portfolio/qr-code.png',
  resumeUrl: 'https://adisuoche01-creater.github.io/adisu-tech/Adisu_Oche_CV.pdf',
  githubUrl: 'https://github.com/adisuoche01-creater',
  githubHandle: '@adisuoche01-creater',
  telegramUrl: 'https://t.me/Mizan_oz',
  facebookUrl: 'https://web.facebook.com/profile.php?id=61567536098860',
  tiktokUrl: 'https://www.tiktok.com/@adis.bro3',
  featuredRepos: [
    { name: 'adisu-tech', url: 'https://github.com/adisuoche01-creater/adisu-tech' },
    { name: 'workamawu-media', url: 'https://github.com/adisuoche01-creater/workamawu-media' },
    { name: 'golden-archive-media', url: 'https://github.com/adisuoche01-creater/golden-archive-media' },
    { name: 'all-9-repositories', url: 'https://github.com/adisuoche01-creater?tab=repositories' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'wru-clearance',
    category: 'Android',
    featured: true,
    accentGradient: ['#0b1b14', '#163829'],
    symbolType: 'clearance',
    stack: ['Android Studio', 'Java'],
  },
  {
    id: 'library-ms',
    category: 'Web App',
    featured: true,
    image: '/assets/portfolio/library-system.jpg',
    accentGradient: ['#1a1712', '#2f2718'],
    symbolType: 'library',
    stack: ['PHP', 'MySQL'],
  },
  {
    id: 'school-ms',
    category: 'Web App',
    featured: true,
    accentGradient: ['#1c2a5a', '#0e1330'],
    symbolType: 'school',
    stack: ['PHP', 'MySQL'],
  },
  {
    id: 'bank-ms',
    category: 'Database',
    image: '/assets/portfolio/bank-system.jpg',
    accentGradient: ['#18222a', '#0f161b'],
    symbolType: 'bank',
    stack: ['MySQL', 'Programming'],
  },
  {
    id: 'hotel-ms',
    category: 'Web App',
    accentGradient: ['#5a3a1c', '#2a1708'],
    symbolType: 'hotel',
    stack: ['PHP', 'MySQL'],
  },
  {
    id: 'pharmacy-ms',
    category: 'Database',
    accentGradient: ['#0f5a45', '#062a21'],
    symbolType: 'pharmacy',
    stack: ['MySQL', 'Programming'],
  },
  {
    id: 'hospital-ms',
    category: 'Database',
    accentGradient: ['#1c4a7a', '#0a1f38'],
    symbolType: 'hospital',
    stack: ['MySQL', 'PHP'],
  },
  {
    id: 'university-field-selection',
    category: 'Web App',
    accentGradient: ['#4a1c6a', '#1a0a2e'],
    symbolType: 'university',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'employee-ms',
    category: 'Database',
    accentGradient: ['#7a3a1c', '#2e1408'],
    symbolType: 'employee',
    stack: ['MySQL', 'Programming'],
  },
];

export const SKILL_CATEGORIES: SkillCategoryData[] = [
  {
    key: 'languages',
    items: [
      { name: 'PHP', level: 70 },
      { name: 'Java', level: 65 },
      { name: 'C#', level: 60 },
      { name: 'VB.NET', level: 55 },
      { name: 'JavaScript', level: 65 },
    ],
  },
  {
    key: 'frontend',
    items: [
      { name: 'HTML5', level: 85 },
      { name: 'CSS3', level: 80 },
      { name: 'Responsive Design', level: 75 },
    ],
  },
  {
    key: 'tools',
    items: [
      { name: 'MySQL', level: 75 },
      { name: 'SQL', level: 75 },
      { name: 'phpMyAdmin', level: 70 },
      { name: 'Git & GitHub', level: 65 },
      { name: 'VS Code', level: 85 },
      { name: 'XAMPP', level: 80 },
      { name: 'Android Studio', level: 60 },
      { name: 'Sketchware Pro', level: 60 },
    ],
  },
  {
    key: 'core',
    items: [
      { name: 'Database Design', level: 70 },
      { name: 'Networking Basics', level: 65 },
      { name: 'Cisco VLAN Basics', level: 55 },
      { name: 'Troubleshooting', level: 70 },
      { name: 'Windows', level: 75 },
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'android-fundamentals',
    year: '2025',
    image: '/assets/portfolio/cert-android.jpg',
  },
  {
    id: 'data-fundamentals',
    year: '2026',
    image: '/assets/portfolio/cert-data.jpg',
  },
];
