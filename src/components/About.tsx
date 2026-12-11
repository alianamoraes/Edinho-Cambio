import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../contexts/LanguageContext';
import sobreIdentidade from '../assets/photos/sobre-identidade.jpg';
import sobreBancada from '../assets/photos/sobre-bancada.jpg';

export function About() {
  const { t } = useLanguage();
  const refText = useScrollReveal<HTMLDivElement>();
  const refImg  = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="py-28 dark:bg-brand-graphite bg-white transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Image side — side-by-side composition */}
          <div ref={refImg} className="relative h-[400px] sm:h-[480px] lg:h-[520px]">
            {/* Offset accent card behind */}
            <div
              aria-hidden="true"
              className="absolute left-5 bottom-0 w-full h-[90%] rounded-2xl dark:bg-brand-surface bg-brand-soft border dark:border-brand-border border-brand-soft-border"
            />

            {/* Photo pair: identidade (equipe) + bancada (trabalho) */}
            <div className="absolute inset-0 bottom-6 grid grid-cols-5 gap-3">
              <figure className="col-span-3 relative rounded-2xl overflow-hidden bg-zinc-900 border dark:border-brand-border border-brand-soft-border">
                <img
                  src={sobreIdentidade}
                  alt="Mecânico da Edinho Câmbio de costas, vestindo a camiseta da oficina com o nome e os telefones"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: '50% 50%' }}
                  width={1000}
                  height={1294}
                  loading="lazy"
                  decoding="async"
                />
              </figure>

              <figure className="col-span-2 relative rounded-2xl overflow-hidden bg-zinc-900 border dark:border-brand-border border-brand-soft-border">
                <img
                  src={sobreBancada}
                  alt="Mecânico montando o câmbio na bancada da oficina"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: '50% 50%' }}
                  width={560}
                  height={725}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
          </div>

          {/* Text side */}
          <div ref={refText} className="lg:pl-4">
            <span className="rule" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-yellow mb-5 select-none">
              {t('about.label')}
            </p>
            <h2
              className="font-display text-[2rem] sm:text-[2.3rem] leading-[1.14] dark:text-white text-gray-900 mb-7"
              style={{ letterSpacing: '-0.01em' }}
            >
              {t('about.title')}
            </h2>
            <div className="space-y-5 text-[0.9375rem] dark:text-zinc-400 text-zinc-600 leading-[1.75]">
              <p>{t('about.text1')}</p>
              <p>{t('about.text2')}</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
