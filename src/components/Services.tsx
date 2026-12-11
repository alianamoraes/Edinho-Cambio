import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../contexts/LanguageContext';

const pillars = [
  { num: '01', titleKey: 'services.pillar1.title', textKey: 'services.pillar1.text' },
  { num: '02', titleKey: 'services.pillar2.title', textKey: 'services.pillar2.text' },
  { num: '03', titleKey: 'services.pillar3.title', textKey: 'services.pillar3.text' },
];

export function Services() {
  const { t } = useLanguage();
  const wa = `https://wa.me/5511947208547?text=${encodeURIComponent(t('whatsapp.defaultMsg'))}`;

  const refTop  = useScrollReveal<HTMLDivElement>();
  const refGrid = useScrollReveal<HTMLDivElement>();

  return (
    <section id="services" className="py-28">
      <div className="max-w-6xl mx-auto px-6">

        {/* Two-column header */}
        <div ref={refTop} className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-end mb-16">
          <div>
            <span className="rule" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-yellow mb-4 select-none">
              {t('services.label')}
            </p>
            <h2
              className="font-display text-[2rem] sm:text-[2.4rem] leading-[1.1] dark:text-white text-gray-900"
              style={{ letterSpacing: '-0.01em' }}
            >
              {t('services.title')}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6">
            <p className="text-[0.9375rem] dark:text-zinc-400 text-zinc-600 leading-[1.75]">
              {t('services.subtitle')}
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

        {/* Pillars — flush grid with hairline dividers */}
        <div
          ref={refGrid}
          className="grid grid-cols-1 md:grid-cols-3 rounded-2xl overflow-hidden border dark:border-brand-border border-brand-soft-border"
        >
          {pillars.map((p, i) => (
            <div
              key={p.num}
              className={`px-8 py-10 flex flex-col gap-4 dark:bg-brand-graphite bg-white hover:dark:bg-brand-surface hover:bg-brand-soft transition-colors duration-300
                ${i < pillars.length - 1 ? 'md:border-r dark:border-brand-border border-brand-soft-border border-b md:border-b-0' : ''}`}
            >
              <span className="text-[11px] font-semibold tracking-widest dark:text-zinc-600 text-zinc-400 select-none font-mono">
                {p.num}
              </span>
              <h3 className="font-sans font-semibold text-[1rem] dark:text-white text-gray-900 leading-snug">
                {t(p.titleKey)}
              </h3>
              <p className="text-[0.875rem] dark:text-zinc-500 text-zinc-500 leading-[1.75]">
                {t(p.textKey)}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
