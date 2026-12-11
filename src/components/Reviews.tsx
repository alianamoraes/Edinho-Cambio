import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../contexts/LanguageContext';

const reviews = [
  {
    name: 'Elenice Lucas',
    text: 'Todos muito profissional, ótimo preço, ela Maria Rita do escritório muito atenciosa.',
    rating: 5,
    initial: 'E',
  },
  {
    name: 'Carlos Alves',
    text: 'Ótima oficina recomendo.',
    rating: 5,
    initial: 'C',
  },
  {
    name: 'Edmilson Costa',
    text: 'Profissional dos bons !!!! Sincero, honesto!!!! Eu indico e testemunho sobre sua integridade profissional!!!! Conhecimento de sobra no que tange a "câmbio AUTOMOTIVO".',
    rating: 5,
    initial: 'E',
  },
  {
    name: 'Coronel Damasio',
    text: 'O Sr Edinho Câmbio e sua equipe são excelente profissionais. Eu levei minha Montana com o câmbio danificado e eles fizeram o câmbio ficou novinho em folha. Fiquei muito agradecido, eu indico a oficina do Edinho Câmbio, o atendimento é excelente.',
    rating: 5,
    initial: 'C',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${count} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 12 12"
          width="13"
          height="13"
          fill={i < count ? '#F5A800' : 'none'}
          stroke={i < count ? '#F5A800' : '#52525b'}
          strokeWidth="1"
          aria-hidden="true"
        >
          <path d="M6 1l1.3 2.6 2.9.4-2.1 2 .5 2.9L6 7.5l-2.6 1.4.5-2.9L1.8 4l2.9-.4L6 1z" />
        </svg>
      ))}
    </div>
  );
}

export function Reviews() {
  const { t } = useLanguage();
  const refHead  = useScrollReveal<HTMLDivElement>();
  const refCards = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="reviews"
      className="py-28 dark:bg-brand-graphite bg-brand-soft transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div ref={refHead} className="mb-14">
          <span className="rule" aria-hidden="true" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-yellow mb-4 select-none">
            {t('reviews.label')}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-10">
            <h2
              className="font-display text-[2.1rem] sm:text-[2.4rem] leading-[1.12] dark:text-white text-gray-900"
              style={{ letterSpacing: '-0.01em' }}
            >
              {t('reviews.title')}
            </h2>
            <p className="text-[0.9375rem] dark:text-zinc-500 text-zinc-500 pb-1">
              {t('reviews.subtitle')}
            </p>
          </div>
        </div>

        {/* Cards grid: 2 col on md, 4 col on xl */}
        <div ref={refCards} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {reviews.map((r, i) => (
            <article
              key={i}
              className="flex flex-col dark:bg-brand-black bg-white rounded-2xl p-7 dark:border dark:border-brand-border border border-brand-soft-border hover:dark:border-brand-yellow/20 hover:border-brand-yellow/30 transition-colors duration-300"
            >
              <Stars count={r.rating} />

              <blockquote className="mt-5 flex-1 text-[0.9375rem] leading-relaxed dark:text-zinc-300 text-zinc-700 font-light italic">
                "{r.text}"
              </blockquote>

              <footer className="mt-7 pt-5 border-t dark:border-brand-border border-brand-soft-border flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full bg-brand-yellow/15 dark:bg-brand-yellow/20 flex items-center justify-center text-brand-yellow font-semibold text-sm shrink-0 select-none"
                  aria-hidden="true"
                >
                  {r.initial}
                </div>
                <div>
                  <p className="text-[0.8125rem] font-semibold dark:text-zinc-200 text-zinc-800 leading-none">
                    {r.name}
                  </p>
                  <p className="mt-0.5 text-[0.6875rem] dark:text-zinc-600 text-zinc-400 tracking-wide">
                    Google Review
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
