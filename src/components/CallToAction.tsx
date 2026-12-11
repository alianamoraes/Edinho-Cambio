import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../contexts/LanguageContext';

export function CallToAction() {
  const { t } = useLanguage();
  const ref = useScrollReveal<HTMLDivElement>();
  const wa  = `https://wa.me/5511947208547?text=${encodeURIComponent(t('whatsapp.defaultMsg'))}`;

  return (
    <section className="py-20 pb-28">
      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={ref}
          className="relative rounded-3xl overflow-hidden dark:bg-brand-graphite bg-brand-soft border dark:border-brand-border border-brand-soft-border"
          style={{ isolation: 'isolate' }}
        >
          {/* Accent glow (decorative) */}
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(245,168,0,0.07) 0%, transparent 70%)' }}
          />

          <div className="relative z-10 px-10 py-14 md:px-16 md:py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div>
                <span className="rule" aria-hidden="true" />
                <h2
                  className="font-display text-[1.9rem] sm:text-[2.2rem] leading-[1.14] dark:text-white text-gray-900"
                  style={{ letterSpacing: '-0.01em' }}
                >
                  {t('cta.title')}
                </h2>
              </div>
              <div className="flex flex-col items-start gap-6">
                <p className="text-[0.9375rem] dark:text-zinc-400 text-zinc-600 leading-[1.75]">
                  {t('cta.subtitle')}
                </p>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-brand-yellow text-brand-black text-sm font-semibold hover:bg-brand-yellow-soft active:scale-95 transition-all duration-200 group"
                >
                  {t('hero.cta')}
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
