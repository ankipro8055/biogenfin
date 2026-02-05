
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Landing from './components/Landing';
import Auth from './components/Auth';
import Generator from './components/Generator';
import Presets from './components/Presets';
import AdminPanel from './components/AdminPanel';
import Community from './components/Community';
import Guidelines from './components/Guidelines';
import About from './components/About';
import Contact from './components/Contact';
import Terms from './components/Terms';
import Privacy from './components/Privacy';
import PresetReviews from './components/PresetReviews';
import Pricing from './components/Pricing';
import PaymentGateway from './components/PaymentGateway';
import InvoiceModal from './components/InvoiceModal';
import { User, BioPreset, SiteConfig, Transaction, ContactMessage, LanguageCode, CurrencyCode, UserLog } from './types';
import { INITIAL_PRESETS } from './constants';
import { TRANSLATIONS } from './i18n';

const DEFAULT_CONFIG: SiteConfig = {
  siteName: "BioGen",
  siteTagline: "AI Studio",
  footerDescription: "Crafting identities for the digital era with cutting-edge artificial intelligence. Elevate your presence instantly.",
  rightsReservedText: "All Rights Reserved © 2025 BIOGEN AI Global Studio",
  isFreeAccess: false,
  maxFreeGenerations: 3, // Reduced for production
  defaultLanguage: 'EN',
  defaultCurrency: 'USD',
  contactInfo: {
    email: "support@biogen.website",
    phone: "+1 (555) 000-BIOGEN",
    address: "123 Innovation Drive, Silicon Valley, CA 94025",
    supportHours: "Mon - Fri, 9AM - 6PM PST"
  },
  guidelines: {
    platforms: [
      { name: "Instagram", limit: "150 Characters" },
      { name: "X (Twitter)", limit: "160 Characters" },
      { name: "LinkedIn", limit: "220 Characters" },
      { name: "Threads", limit: "499 Characters" },
      { name: "WhatsApp", limit: "139 Characters" },
      { name: "Facebook", limit: "101 Characters" },
      { name: "Pinterest", limit: "160 Characters" }
    ],
    standards: [
      { title: "Authenticity Matters", desc: "Use BioGen as a foundation, then sprinkle in your unique voice and facts.", isPositive: true },
      { title: "Professionalism", desc: "Maintain a respectful tone for professional platforms like LinkedIn.", isPositive: true },
      { title: "Misrepresentation", desc: "Do not generate bios that claim false credentials or impersonate others.", isPositive: false }
    ]
  },
  community: {
    title: "Creator Community",
    description: "Join 10,000+ creators sharing their growth strategies and bio experiments.",
    members: [
      { name: "Alex Rivers", role: "Digital Nomad", bio: "BioGen helped me triple my link-in-bio clicks in just two weeks.", img: "https://i.pravatar.cc/150?u=alex" },
      { name: "Sarah Chen", role: "SaaS Founder", bio: "Finally a tool that understands the professional yet witty balance needed for X.", img: "https://i.pravatar.cc/150?u=sarah" },
      { name: "Marcus Thorne", role: "Creative Director", bio: "The minimalist presets are elite. Perfectly captured my studio's vibe.", img: "https://i.pravatar.cc/150?u=marcus" }
    ],
    discordTitle: "Join the Discord Inner Circle",
    discordDescription: "Weekly profile audits, exclusive prompts, and networking with the world's top digital creators.",
    discordLink: "#"
  },
  termsOfService: "1. Acceptance of Terms\nBy accessing and using BioGen, you agree to be bound by these Terms of Service and all applicable laws and regulations.\n\n2. Use License\nPermission is granted to use the AI-generated content for your profiles.",
  privacyPolicy: "1. Information We Collect\nWe collect information you provide directly to us.\n\n2. How We Use Data\nThe data is used to generate custom bio suggestions.",
  plans: {
    free: {
      name: "Standard",
      description: "Perfect for a quick refresh of your personal profile.",
      benefits: ["3 Credits / Day", "Basic AI Presets"]
    },
    monthly: {
      name: "Pro Monthly",
      price: 19.99,
      description: "Unlimited concepts for creators and growing brands.",
      benefits: ["Unlimited Generations", "100+ Premium Presets", "Elite Core AI", "Commercial License"]
    },
    yearly: {
      name: "Annual Elite",
      price: 149.99,
      description: "The ultimate suite for professionals and agencies.",
      benefits: ["Unlimited Generations", "Elite Core AI", "Commercial License", "Early Access", "Ad-free"]
    }
  },
  paymentGateways: {
    // Keys removed for production security. Admin must set these in panel.
    stripe: { enabled: true, publicKey: '' },
    razorpay: { enabled: true, keyId: '' }
  }
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [presets, setPresets] = useState<BioPreset[]>(INITIAL_PRESETS);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [selectedPreset, setSelectedPreset] = useState<BioPreset | null>(null);
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);
  const [checkoutPlan, setCheckoutPlan] = useState<{name: string, price: number} | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeInvoice, setActiveInvoice] = useState<Transaction | null>(null);
  const [loginLogs, setLoginLogs] = useState<UserLog[]>([]);

  const [language, setLanguage] = useState<LanguageCode>(DEFAULT_CONFIG.defaultLanguage);
  const [currency, setCurrency] = useState<CurrencyCode>(DEFAULT_CONFIG.defaultCurrency);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    // Load Config
    const savedConfig = localStorage.getItem('biogen_config');
    if (savedConfig) {
      try {
        const parsed = JSON.parse(savedConfig);
        const merged = { ...DEFAULT_CONFIG, ...parsed };
        setConfig(merged);
      } catch (e) {
        setConfig(DEFAULT_CONFIG);
      }
    }

    // Load Preferences
    const savedLang = localStorage.getItem('biogen_language');
    if (savedLang) setLanguage(savedLang as LanguageCode);

    const savedCurr = localStorage.getItem('biogen_currency');
    if (savedCurr) setCurrency(savedCurr as CurrencyCode);

    // Load Data
    const savedUser = localStorage.getItem('biogen_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    const savedTx = localStorage.getItem('biogen_transactions');
    if (savedTx) setTransactions(JSON.parse(savedTx));

    const savedMessages = localStorage.getItem('biogen_messages');
    if (savedMessages) setContactMessages(JSON.parse(savedMessages));

    const savedPresets = localStorage.getItem('biogen_presets');
    if (savedPresets) setPresets(JSON.parse(savedPresets));

    const savedLogs = localStorage.getItem('biogen_logs');
    if (savedLogs) setLoginLogs(JSON.parse(savedLogs));

    // Initialize User Database & Seed Admin
    const savedAllUsers = localStorage.getItem('biogen_all_users');
    if (savedAllUsers) {
      setAllUsers(JSON.parse(savedAllUsers));
    } else {
      // FRESH DEPLOYMENT SEEDING
      // Hardcoded Admin as requested for production readiness
      const rootAdmin: User = {
        id: 'root-admin',
        name: 'Ankit Verma',
        email: 'ankitkrverma429@gmail.com',
        role: 'admin',
        isLoggedIn: false,
        creditsUsed: 0,
        isPremium: true,
        password: '12345'
      };
      const initialUsers = [rootAdmin];
      setAllUsers(initialUsers);
      localStorage.setItem('biogen_all_users', JSON.stringify(initialUsers));
    }
  }, []);

  const handleUpdateConfig = (newConfig: SiteConfig) => {
    setConfig(newConfig);
    localStorage.setItem('biogen_config', JSON.stringify(newConfig));
  };

  const handleLanguageChange = (lang: LanguageCode) => {
    setLanguage(lang);
    localStorage.setItem('biogen_language', lang);
  };

  const handleCurrencyChange = (curr: CurrencyCode) => {
    setCurrency(curr);
    localStorage.setItem('biogen_currency', curr);
  };

  const handleUpdatePresets = (newPresets: BioPreset[]) => {
    setPresets(newPresets);
    localStorage.setItem('biogen_presets', JSON.stringify(newPresets));
  };

  const handleUpdateUserRole = (userId: string, newRole: 'user' | 'admin') => {
    const updatedAll = allUsers.map(u => u.id === userId ? { ...u, role: newRole } : u);
    setAllUsers(updatedAll);
    localStorage.setItem('biogen_all_users', JSON.stringify(updatedAll));
    
    if (user && user.id === userId) {
      const updatedUser = { ...user, role: newRole };
      setUser(updatedUser);
      localStorage.setItem('biogen_user', JSON.stringify(updatedUser));
    }
  };

  const handleUpdateUserCredits = (creditsUsed: number) => {
    if (!user) return;
    const updatedUser = { ...user, creditsUsed };
    setUser(updatedUser);
    localStorage.setItem('biogen_user', JSON.stringify(updatedUser));
    
    const updatedAll = allUsers.map(u => u.id === user.id ? updatedUser : u);
    setAllUsers(updatedAll);
    localStorage.setItem('biogen_all_users', JSON.stringify(updatedAll));
  };

  const handleUpdateUserCredentials = (userId: string, newEmail: string, newPass: string) => {
    const updatedAll = allUsers.map(u => u.id === userId ? { ...u, email: newEmail, password: newPass } : u);
    setAllUsers(updatedAll);
    localStorage.setItem('biogen_all_users', JSON.stringify(updatedAll));

    if (user && user.id === userId) {
        const updatedUser = { ...user, email: newEmail, password: newPass };
        setUser(updatedUser);
        localStorage.setItem('biogen_user', JSON.stringify(updatedUser));
    }
  };

  const handleUpgradeToPremium = (gateway: string) => {
    if (!user || !checkoutPlan) return;

    const newTx: Transaction = {
      id: 'tx_' + Math.random().toString(36).substr(2, 9),
      userId: user.id,
      userEmail: user.email,
      userName: user.name,
      planName: checkoutPlan.name,
      amount: checkoutPlan.price,
      currency: currency,
      date: new Date().toLocaleString(),
      gateway: gateway,
      invoiceNumber: 'INV-' + Date.now().toString().slice(-6)
    };

    const updatedTransactions = [newTx, ...transactions];
    setTransactions(updatedTransactions);
    localStorage.setItem('biogen_transactions', JSON.stringify(updatedTransactions));

    const updatedUser = { ...user, isPremium: true };
    setUser(updatedUser);
    localStorage.setItem('biogen_user', JSON.stringify(updatedUser));
    
    const updatedAll = allUsers.map(u => u.id === user.id ? updatedUser : u);
    setAllUsers(updatedAll);
    localStorage.setItem('biogen_all_users', JSON.stringify(updatedAll));

    setCheckoutPlan(null);
    setCurrentPage('generator');
    setActiveInvoice(newTx);
  };

  const handleNewContactMessage = (msg: Omit<ContactMessage, 'id' | 'timestamp' | 'status'>) => {
    const fullMsg: ContactMessage = {
      ...msg,
      id: 'msg_' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleString(),
      status: 'new'
    };
    const updated = [fullMsg, ...contactMessages];
    setContactMessages(updated);
    localStorage.setItem('biogen_messages', JSON.stringify(updated));
  };

  const handleLogin = (isAdmin: boolean, email: string, password?: string) => {
    const timestamp = new Date().toLocaleString();
    let targetUser = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!targetUser) {
      // New User Sign Up (Default to User Role)
      // Note: Admin is seeded in useEffect, so new signups are regular users
      targetUser = {
        id: 'user-' + Date.now(),
        name: email.split('@')[0],
        email: email,
        role: 'user', 
        isLoggedIn: true,
        creditsUsed: 0,
        isPremium: false,
        lastLogin: timestamp,
        password: password
      };
      const updatedAll = [...allUsers, targetUser];
      setAllUsers(updatedAll);
      localStorage.setItem('biogen_all_users', JSON.stringify(updatedAll));
    } else {
      // Existing User Login
      targetUser = { ...targetUser, lastLogin: timestamp, isLoggedIn: true };
      const updatedAll = allUsers.map(u => u.id === targetUser!.id ? targetUser! : u);
      setAllUsers(updatedAll);
      localStorage.setItem('biogen_all_users', JSON.stringify(updatedAll));
    }

    // Create log entry
    const newLog: UserLog = {
      id: 'log_' + Date.now(),
      email: email,
      timestamp: timestamp,
      action: 'Login',
      status: 'success'
    };
    const updatedLogs = [newLog, ...loginLogs];
    setLoginLogs(updatedLogs);
    localStorage.setItem('biogen_logs', JSON.stringify(updatedLogs));

    setUser(targetUser);
    localStorage.setItem('biogen_user', JSON.stringify(targetUser));
    setCurrentPage('generator');
    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('biogen_user');
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleOpenReviews = (preset: BioPreset) => {
    setSelectedPreset(preset);
    navigate('reviews');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Landing t={t} onGetStarted={() => navigate(user ? 'generator' : 'login')} onExplorePresets={() => navigate('presets')} onLearnTechnique={() => navigate('guidelines')} />;
      case 'login':
        return <Auth t={t} onLoginSuccess={handleLogin} allUsers={allUsers} />;
      case 'generator':
        return user ? <Generator t={t} currency={currency} user={user} config={config} userTransactions={transactions.filter(t => t.userId === user.id)} onViewInvoice={(tx) => setActiveInvoice(tx)} onUpdateCredits={handleUpdateUserCredits} onUpgrade={() => navigate('pricing')} /> : <Auth t={t} onLoginSuccess={handleLogin} allUsers={allUsers} />;
      case 'presets':
        return <Presets t={t} onReview={handleOpenReviews} globalPresets={presets} />;
      case 'pricing':
        return <Pricing t={t} config={config} user={user} activeCurrency={currency} onSelectPlan={(name, price) => setCheckoutPlan({name, price})} onNavigate={navigate} />;
      case 'reviews':
        return selectedPreset ? <PresetReviews t={t} preset={selectedPreset} onBack={() => navigate('presets')} /> : <Presets t={t} onReview={handleOpenReviews} globalPresets={presets} />;
      case 'admin':
        return user?.role === 'admin' ? <AdminPanel config={config} onUpdateConfig={handleUpdateConfig} transactions={transactions} messages={contactMessages} users={allUsers} onUpdateUserRole={handleUpdateUserRole} globalPresets={presets} onUpdatePresets={handleUpdatePresets} onViewInvoice={(tx) => setActiveInvoice(tx)} loginLogs={loginLogs} currentUser={user} onUpdateCredentials={handleUpdateUserCredentials} /> : <Generator t={t} currency={currency} user={user!} config={config} userTransactions={transactions.filter(t => t.userId === user!.id)} onViewInvoice={(tx) => setActiveInvoice(tx)} onUpdateCredits={handleUpdateUserCredits} onUpgrade={() => navigate('pricing')} />;
      case 'community':
        return <Community t={t} config={config} />;
      case 'guidelines':
        return <Guidelines t={t} config={config} />;
      case 'about':
        return <About t={t} config={config} onContactClick={() => navigate('contact')} />;
      case 'contact':
        return <Contact t={t} config={config} onSendMessage={handleNewContactMessage} />;
      case 'terms':
        return <Terms config={config} />;
      case 'privacy':
        return <Privacy config={config} />;
      default:
        return <Landing t={t} onGetStarted={() => navigate('login')} onExplorePresets={() => navigate('presets')} onLearnTechnique={() => navigate('guidelines')} />;
    }
  };

  return (
    <Layout t={t} user={user} config={config} language={language} currency={currency} onLanguageChange={handleLanguageChange} onCurrencyChange={handleCurrencyChange} onLogout={handleLogout} onNavigate={navigate} currentPage={currentPage}>
      <div className="animate-in fade-in duration-700">
        {renderPage()}
      </div>
      {checkoutPlan && <PaymentGateway plan={checkoutPlan} config={config} activeCurrency={currency} onSuccess={(gateway) => handleUpgradeToPremium(gateway)} onCancel={() => setCheckoutPlan(null)} t={t} />}
      {activeInvoice && <InvoiceModal transaction={activeInvoice} onClose={() => setActiveInvoice(null)} t={t} />}
    </Layout>
  );
};
