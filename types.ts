
export enum Platform {
  INSTAGRAM = 'Instagram',
  TWITTER = 'X (Twitter)',
  LINKEDIN = 'LinkedIn',
  THREADS = 'Threads',
  TIKTOK = 'TikTok',
  WHATSAPP = 'WhatsApp',
  FACEBOOK = 'Facebook',
  PINTEREST = 'Pinterest'
}

export enum Tone {
  PROFESSIONAL = 'Professional',
  FUNNY = 'Funny/Witty',
  MINIMALIST = 'Minimalist',
  CREATIVE = 'Creative',
  AESTHETIC = 'Aesthetic',
  TECHY = 'Tech-focused'
}

export type LanguageCode = 'EN' | 'ES' | 'FR' | 'DE' | 'HI' | 'JP';
export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR' | 'JPY';

export interface BioPreset {
  id: string;
  category: string;
  content: string;
  tags: string[];
  likes: number;
  shares: number;
  rating: number;
  reviewCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  isLoggedIn: boolean;
  creditsUsed: number;
  isPremium?: boolean;
  lastLogin?: string;
  password?: string;
}

export interface UserLog {
  id: string;
  email: string;
  timestamp: string;
  action: string;
  status: 'success' | 'failed';
  ip?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  planName: string;
  amount: number;
  currency: CurrencyCode;
  date: string;
  gateway: string;
  invoiceNumber: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  status: 'new' | 'read' | 'replied';
}

export interface PlanDetails {
  name: string;
  description: string;
  benefits: string[];
  price?: number;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  supportHours: string;
}

export interface GuidelinePlatform {
  name: string;
  limit: string;
}

export interface GuidelineStandard {
  title: string;
  desc: string;
  isPositive: boolean;
}

export interface CommunityMember {
  name: string;
  role: string;
  bio: string;
  img: string;
}

export interface SiteConfig {
  siteName: string;
  siteTagline: string;
  footerDescription: string;
  rightsReservedText: string;
  isFreeAccess: boolean;
  maxFreeGenerations: number;
  defaultLanguage: LanguageCode;
  defaultCurrency: CurrencyCode;
  contactInfo: ContactInfo;
  guidelines: {
    platforms: GuidelinePlatform[];
    standards: GuidelineStandard[];
  };
  community: {
    title: string;
    description: string;
    members: CommunityMember[];
    discordTitle: string;
    discordDescription: string;
    discordLink: string;
  };
  termsOfService: string;
  privacyPolicy: string;
  plans: {
    free: PlanDetails;
    monthly: PlanDetails & { price: number };
    yearly: PlanDetails & { price: number };
  };
  paymentGateways: {
    stripe: { enabled: boolean; publicKey: string };
    razorpay: { enabled: boolean; keyId: string };
  };
}

export interface GeneratedBio {
  content: string;
  tone: Tone;
  platform: Platform;
}
