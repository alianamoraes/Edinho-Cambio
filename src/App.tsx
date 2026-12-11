import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { CallToAction } from './components/CallToAction';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen font-sans selection:bg-brand-yellow/25">
          <Header />
          <main>
            <Hero />
            <About />
            <Services />
            <Reviews />
            <Contact />
            <CallToAction />
          </main>
          <Footer />
          <FloatingWhatsApp />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
