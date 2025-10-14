import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ja';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    
    // Home
    'home.greeting': 'Hello, I\'m',
    'home.role': 'Full-Stack Developer',
    'home.subtitle': 'WordPress & Shopify Specialist',
    'home.cta': 'View My Work',
    'home.contact': 'Get In Touch',
    
    // About
    'about.title': 'About Me',
    'about.intro': 'I am a full-stack developer specializing in creating comprehensive web solutions from front-end to back-end. As a full-stack developer, I handle everything from user interface design and client-side functionality to server-side logic, database management, and deployment.',
    'about.education': 'Education',
    'about.university': 'Bachelor of Computer Science',
    'about.universityName': 'Tokyo University',
    'about.graduationYear': 'Graduated: 2018',
    'about.expertise': 'My expertise spans across multiple technologies including modern JavaScript frameworks, PHP-based systems, and e-commerce platforms. I pride myself on building scalable, maintainable applications that deliver exceptional user experiences.',
    
    // Projects
    'projects.title': 'Featured Projects',
    'projects.viewDetails': 'View Details',
    'projects.close': 'Close',
    'projects.techStack': 'Tech Stack',
    
    // Skills
    'skills.title': 'Technical Skills',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.cms': 'CMS & E-commerce',
    
    // Contact
    'contact.title': 'Get In Touch',
    'contact.description': 'I\'m currently available for freelance work and full-time opportunities. Let\'s create something amazing together!',
    'contact.email': 'Email',
    'contact.location': 'Location',
    'contact.locationValue': 'Tokyo, Japan',
  },
  ja: {
    // Navigation
    'nav.home': 'ホーム',
    'nav.about': '自己紹介',
    'nav.projects': 'プロジェクト',
    'nav.skills': 'スキル',
    'nav.contact': 'お問い合わせ',
    
    // Home
    'home.greeting': 'こんにちは、',
    'home.role': 'フルスタック開発者',
    'home.subtitle': 'WordPress & Shopify スペシャリスト',
    'home.cta': '作品を見る',
    'home.contact': 'お問い合わせ',
    
    // About
    'about.title': '自己紹介',
    'about.intro': '私はフロントエンドからバックエンドまで包括的なWebソリューションを構築するフルスタック開発者です。フルスタック開発者として、ユーザーインターフェースの設計とクライアント側の機能から、サーバー側のロジック、データベース管理、デプロイメントまで、すべてを担当しています。',
    'about.education': '学歴',
    'about.university': 'コンピュータサイエンス学士',
    'about.universityName': '東京大学',
    'about.graduationYear': '卒業年: 2018年',
    'about.expertise': '最新のJavaScriptフレームワーク、PHPベースのシステム、eコマースプラットフォームなど、複数の技術にわたる専門知識を持っています。スケーラブルで保守性の高いアプリケーションを構築し、優れたユーザー体験を提供することに誇りを持っています。',
    
    // Projects
    'projects.title': '主なプロジェクト',
    'projects.viewDetails': '詳細を見る',
    'projects.close': '閉じる',
    'projects.techStack': '使用技術',
    
    // Skills
    'skills.title': '技術スキル',
    'skills.frontend': 'フロントエンド',
    'skills.backend': 'バックエンド',
    'skills.cms': 'CMS & Eコマース',
    
    // Contact
    'contact.title': 'お問い合わせ',
    'contact.description': 'フリーランスの仕事や正社員の機会を募集しています。一緒に素晴らしいものを作りましょう！',
    'contact.email': 'メール',
    'contact.location': '所在地',
    'contact.locationValue': '東京、日本',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
