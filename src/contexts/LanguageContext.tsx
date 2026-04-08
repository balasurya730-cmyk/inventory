import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ta' | 'hi';

interface Translations {
  [key: string]: {
    en: string;
    ta: string;
    hi: string;
  };
}

const translations: Translations = {
  home: { en: 'Home', ta: 'முகப்பு', hi: 'होम' },
  about: { en: 'About', ta: 'பற்றி', hi: 'के बारे में' },
  features: { en: 'Features', ta: 'அம்சங்கள்', hi: 'विशेषताएं' },
  dashboard: { en: 'Dashboard', ta: 'டாஷ்போர்டு', hi: 'डैशबोर्ड' },
  contact: { en: 'Contact', ta: 'தொடர்பு', hi: 'संपर्क' },
  login: { en: 'Login', ta: 'உள்நுழைய', hi: 'लॉगिन' },
  signup: { en: 'Sign Up', ta: 'பதிவு செய்க', hi: 'साइन अप' },
  logout: { en: 'Logout', ta: 'வெளியேறு', hi: 'लॉगआउट' },
  products: { en: 'Products', ta: 'தயாரிப்புகள்', hi: 'उत्पाद' },
  sales: { en: 'Sales', ta: 'விற்பனை', hi: 'बिक्री' },
  profit: { en: 'Profit', ta: 'லாபம்', hi: 'लाभ' },
  notifications: { en: 'Notifications', ta: 'அறிவிப்புகள்', hi: 'सूचनाएं' },
  stock: { en: 'Stock', ta: 'பங்கு', hi: 'स्टॉक' },
  lowStock: { en: 'Low Stock', ta: 'குறைந்த பங்கு', hi: 'कम स्टॉक' },
  addProduct: { en: 'Add Product', ta: 'தயாரிப்பு சேர்க்கவும்', hi: 'उत्पाद जोड़ें' },
  recordSale: { en: 'Record Sale', ta: 'விற்பனை பதிவு செய்க', hi: 'बिक्री रिकॉर्ड करें' },
  dailyProfit: { en: 'Daily Profit', ta: 'தினசரி லாபம்', hi: 'दैनिक लाभ' },
  monthlyProfit: { en: 'Monthly Profit', ta: 'மாதாந்திர லாபம்', hi: 'मासिक लाभ' },
  totalProducts: { en: 'Total Products', ta: 'மொத்த தயாரிப்புகள்', hi: 'कुल उत्पाद' },
  totalSales: { en: 'Total Sales', ta: 'மொத்த விற்பனை', hi: 'कुल बिक्री' },
  price: { en: 'Price', ta: 'விலை', hi: 'कीमत' },
  category: { en: 'Category', ta: 'வகை', hi: 'श्रेणी' },
  quantity: { en: 'Quantity', ta: 'அளவு', hi: 'मात्रा' },
  actions: { en: 'Actions', ta: 'செயல்கள்', hi: 'क्रियाएं' },
  edit: { en: 'Edit', ta: 'திருத்து', hi: 'संपादित करें' },
  delete: { en: 'Delete', ta: 'நீக்கு', hi: 'हटाएं' },
  save: { en: 'Save', ta: 'சேமி', hi: 'सेव करें' },
  cancel: { en: 'Cancel', ta: 'ரத்து செய்', hi: 'रद्द करें' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
