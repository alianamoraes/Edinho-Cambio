import { useLanguage } from '../contexts/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t dark:border-brand-border border-brand-soft-border py-8 dark:bg-brand-graphite bg-white">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-5">

        <a
          href="#"
          className="flex items-center gap-2 group"
          aria-label="Edinho Câmbio — voltar ao topo"
        >
          <span
            className="w-6 h-6 rounded flex items-center justify-center bg-brand-yellow text-brand-black font-display text-sm leading-none select-none transition-transform duration-300 group-hover:rotate-3"
            aria-hidden="true"
          >
            E
          </span>
          <span className="font-sans font-semibold text-[13px] tracking-tight dark:text-zinc-400 text-zinc-500">
            Edinho Câmbio
          </span>
        </a>

        <p className="text-[12px] dark:text-zinc-600 text-zinc-400 text-center leading-relaxed">
          {t('footer.rights')}
        </p>

      </div>
    </footer>
  );
}
