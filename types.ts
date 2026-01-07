export type Language = 'en' | 'zh' | 'jp' | 'kr';

export type UserRole = 'professor' | 'student';

export type AuthMode = 'login' | 'signup';

export interface Student {
  id: string;
  name: string;
  company: string;
  level: string;
  nextSession: string; // ISO date string
  avatar: string;
  region: 'CN' | 'JP' | 'KR';
}

export interface Translation {
  dashboard: string;
  students: string;
  materials: string;
  schedule: string;
  launchSession: string;
  uploadMaterial: string;
  aiAssistant: string;
  welcome: string;
  role: string;
  techSpecs: string;
  generatePlan: string;
  // Landing Page
  landingHeroTitle: string;
  landingHeroSubtitle: string;
  enterPortal: string;
  login: string;
  signup: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  // Auth
  emailLabel: string;
  passwordLabel: string;
  nameLabel: string;
  iAmA: string;
  student: string;
  professor: string;
  profNote: string;
  createAccount: string;
  signIn: string;
  noAccount: string;
  hasAccount: string;
  // Student Dash
  myProgress: string;
  findProfessor: string;
  upcomingClass: string;
}

export interface CourseMaterial {
  id: string;
  title: string;
  type: 'PDF' | 'PPT' | 'VIDEO';
  uploadDate: string;
}