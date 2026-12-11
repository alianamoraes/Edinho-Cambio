import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { cn } from '../lib/utils';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const links = [
    { href: '#about',    label: t('nav.about') },
    { href: '#services', label: t('nav.services') },
    { href: '#reviews',  label: t('nav.reviews') },
    { href: '#contact',  label: t('nav.contact') },
  ];

  const wa = `https://wa.me/5511947208547?text=${encodeURIComponent(t('whatsapp.defaultMsg'))}`;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'dark:bg-brand-black/80 bg-white/85 backdrop-blur-xl border-b dark:border-brand-border border-brand-soft-border py-3 shadow-sm'
            : 'bg-transparent py-5'
        )}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-3 sm:gap-6">

          {/* Wordmark */}
          <a href="#" className="flex items-center gap-2 mr-auto group min-w-0" aria-label="Edinho Câmbio — início">
            <span
              className="w-7 h-7 rounded flex items-center justify-center bg-brand-yellow text-brand-black font-display text-base leading-none select-none transition-transform duration-300 group-hover:rotate-3 shrink-0"
              aria-hidden="true"
            >
              E
            </span>
            <span className="font-sans font-semibold text-[14px] sm:text-[15px] tracking-tight dark:text-white text-gray-900 truncate">
              Edinho <span className="font-light opacity-70">Câmbio</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navegação principal">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13px] font-medium dark:text-zinc-400 text-zinc-500 hover:dark:text-white hover:text-zinc-900 transition-colors duration-200 tracking-wide"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="hidden md:flex items-center gap-1 ml-4 pl-4 dark:border-brand-border border-brand-soft-border border-l">
            <button
              onClick={toggleLanguage}
              className="h-8 px-2.5 rounded text-[12px] font-semibold tracking-wider dark:text-zinc-400 text-zinc-500 hover:dark:text-white hover:text-zinc-900 transition-colors duration-200 uppercase"
              aria-label={t('lang.toggle')}
            >
              {language === 'pt' ? 'EN' : 'PT'}
            </button>
            <button
              onClick={toggleTheme}
              className="h-8 w-8 flex items-center justify-center rounded dark:text-zinc-400 text-zinc-500 hover:dark:text-white hover:text-zinc-900 transition-colors duration-200"
              aria-label={t('theme.toggle')}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 ml-2 px-4 py-2 rounded-lg bg-brand-yellow text-brand-black text-[13px] font-semibold hover:bg-brand-yellow-soft transition-colors duration-200 leading-none"
          >
            {t('hero.cta')}
          </a>

          {/* Mobile controls */}
          <div className="md:hidden ml-auto flex items-center gap-1.5 shrink-0">
            <button
              onClick={toggleLanguage}
              className="h-9 min-w-9 px-2.5 inline-flex items-center justify-center rounded-lg dark:bg-brand-surface/80 bg-white/70 backdrop-blur-sm dark:border dark:border-brand-border border border-brand-soft-border text-[11px] font-semibold tracking-[0.14em] uppercase dark:text-zinc-300 text-zinc-700 hover:text-brand-yellow dark:hover:text-brand-yellow transition-colors"
              aria-label={t('lang.toggle')}
              title={language === 'pt' ? 'Switch to English' : 'Mudar para português'}
            >
              {language === 'pt' ? 'EN' : 'PT'}
            </button>
            <button
              onClick={toggleTheme}
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg dark:bg-brand-surface/80 bg-white/70 backdrop-blur-sm dark:border dark:border-brand-border border border-brand-soft-border dark:text-zinc-300 text-zinc-700 hover:text-brand-yellow dark:hover:text-brand-yellow transition-colors"
              aria-label={t('theme.toggle')}
              title={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              className="w-9 h-9 flex items-center justify-center rounded-lg dark:bg-brand-surface/80 bg-white/70 backdrop-blur-sm dark:border dark:border-brand-border border border-brand-soft-border dark:text-zinc-300 text-zinc-700"
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-300',
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 dark:bg-brand-black/70 bg-black/40 backdrop-blur-sm transition-opacity duration-300',
            menuOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setMenuOpen(false)}
        />

        {/* Panel */}
        <div
          id="mobile-navigation"
          className={cn(
            'absolute inset-y-0 right-0 w-72 dark:bg-brand-graphite bg-white shadow-2xl transition-transform duration-300 flex flex-col pt-24 pb-8 px-8',
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <nav className="flex flex-col gap-1">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-medium dark:text-zinc-200 text-zinc-800 hover:text-brand-yellow dark:hover:text-brand-yellow transition-colors border-b dark:border-brand-border border-brand-soft-border"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-8 w-full py-3.5 rounded-lg bg-brand-yellow text-brand-black text-sm font-semibold text-center hover:bg-brand-yellow-soft transition-colors"
          >
            {t('hero.cta')}
          </a>
        </div>
      </div>
    </>
  );
}
