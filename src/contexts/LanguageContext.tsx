import { createContext, useContext, useState, useEffect } from 'react';

type Language = 'pt' | 'en';

type Translations = {
  [key in Language]: { [key: string]: string };
};

const translations: Translations = {
  pt: {
    // Nav
    'nav.about':    'Sobre a Oficina',
    'nav.services': 'Serviços',
    'nav.reviews':  'Avaliações',
    'nav.contact':  'Contato',
    // Hero
    'hero.badge':    'Especialistas em Câmbio Automotivo',
    'hero.title':    'Transmissão do seu carro em boas mãos.',
    'hero.subtitle': 'Atendimento especializado e transparente em Mogi das Cruzes. Fale conosco sobre o seu veículo.',
    'hero.cta':      'Solicitar orçamento',
    'hero.location': 'Mogi das Cruzes, SP',
    // About
    'about.label': 'Sobre nós',
    'about.title': 'Profissionalismo e transparência em cada serviço',
    'about.text1': 'Na Edinho Câmbio, nosso foco é resolver os problemas do seu veículo com agilidade e honestidade.',
    'about.text2': 'Localizada em Mogi das Cruzes, nossa oficina está pronta para receber você e oferecer o melhor atendimento para o câmbio do seu carro.',
    // Services
    'services.label':   'O que fazemos',
    'services.title':   'Câmbio automotivo com cuidado e precisão',
    'services.subtitle': 'Traga seu carro para uma avaliação. Estamos prontos para conversar, entender o problema e apresentar um orçamento claro e direto.',
    'services.pillar1.title': 'Diagnóstico personalizado',
    'services.pillar1.text':  'Ouvimos você primeiro. Entendemos o comportamento do veículo antes de qualquer intervenção.',
    'services.pillar2.title': 'Atendimento direto',
    'services.pillar2.text':  'Sem intermediários. Você fala diretamente com quem cuida do seu câmbio.',
    'services.pillar3.title': 'Orçamento transparente',
    'services.pillar3.text':  'Receba um orçamento claro antes de qualquer serviço. Sem surpresas.',
    // Reviews
    'reviews.label':    'O que dizem',
    'reviews.title':    'A confiança de quem já nos visitou',
    'reviews.subtitle': 'Avaliações reais de clientes no Google.',
    // Contact
    'contact.label':   'Fale com a gente',
    'contact.title':   'Como podemos ajudar com o seu carro hoje?',
    'contact.whatsapp': 'WhatsApp',
    'contact.phone':    'Telefone fixo',
    'contact.address':  'Endereço',
    'contact.hours':    'Horário de atendimento',
    'contact.mapBtn':   'Abrir no Google Maps',
    // CTA
    'cta.title':    'Pronto para colocar seu câmbio em ordem?',
    'cta.subtitle': 'Entre em contato pelo WhatsApp. Atendemos de segunda a sexta, das 8h às 18h.',
    // Footer
    'footer.rights': 'Todos os direitos reservados. Desenvolvido por Aliana Moraes.',
    // Misc
    'whatsapp.defaultMsg': 'Olá, gostaria de falar sobre meu carro e fazer um orçamento.',
    'theme.toggle': 'Alternar tema',
    'lang.toggle':  'Alternar idioma',
    'days.mon-fri': 'Segunda a sexta-feira',
  },
  en: {
    // Nav
    'nav.about':    'About Us',
    'nav.services': 'Services',
    'nav.reviews':  'Reviews',
    'nav.contact':  'Contact',
    // Hero
    'hero.badge':    'Automotive Transmission Specialists',
    'hero.title':    "Your car's transmission in good hands.",
    'hero.subtitle': 'Specialized and transparent service in Mogi das Cruzes. Talk to us about your vehicle.',
    'hero.cta':      'Request a quote',
    'hero.location': 'Mogi das Cruzes, SP',
    // About
    'about.label': 'About us',
    'about.title': 'Professionalism and transparency in every service',
    'about.text1': "At Edinho Câmbio, our focus is to solve your vehicle's problems with agility and honesty.",
    'about.text2': 'Located in Mogi das Cruzes, our shop is ready to welcome you and offer the best service for your car\'s transmission.',
    // Services
    'services.label':   'What we do',
    'services.title':   'Automotive transmission with care and precision',
    'services.subtitle': 'Bring your car for an evaluation. We are ready to talk, understand the problem, and present a clear and direct quote.',
    'services.pillar1.title': 'Personalised assessment',
    'services.pillar1.text':  "We listen first. We understand the vehicle's behaviour before any intervention.",
    'services.pillar2.title': 'Direct service',
    'services.pillar2.text':  'No intermediaries. You speak directly with the person looking after your transmission.',
    'services.pillar3.title': 'Transparent quote',
    'services.pillar3.text':  'Receive a clear quote before any work begins. No surprises.',
    // Reviews
    'reviews.label':    'Testimonials',
    'reviews.title':    'The trust of those who have visited us',
    'reviews.subtitle': 'Real customer reviews on Google.',
    // Contact
    'contact.label':    'Get in touch',
    'contact.title':    'How can we help with your car today?',
    'contact.whatsapp': 'WhatsApp',
    'contact.phone':    'Landline',
    'contact.address':  'Address',
    'contact.hours':    'Business hours',
    'contact.mapBtn':   'Open in Google Maps',
    // CTA
    'cta.title':    'Ready to get your transmission sorted?',
    'cta.subtitle': 'Get in touch on WhatsApp. We are available Monday to Friday, 8am to 6pm.',
    // Footer
    'footer.rights': 'All rights reserved. Developed by Aliana Moraes.',
    // Misc
    'whatsapp.defaultMsg': 'Olá, gostaria de falar sobre meu carro e fazer um orçamento.',
    'theme.toggle': 'Toggle theme',
    'lang.toggle':  'Toggle language',
    'days.mon-fri': 'Monday to Friday',
  },
};

interface LanguageContextType {
  language: Language;
  t: (key: string) => string;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('pt');

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language;
    if (saved === 'pt' || saved === 'en') setLanguage(saved);
  }, []);

  const toggleLanguage = () => {
    setLanguage(prev => {
      const next = prev === 'pt' ? 'en' : 'pt';
      localStorage.setItem('language', next);
      return next;
    });
  };

  const t = (key: string): string => translations[language][key] ?? key;

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
