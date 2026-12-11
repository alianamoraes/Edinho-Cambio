import { ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import heroDestaque from '../assets/photos/hero-destaque.jpg';
import heroPecas from '../assets/photos/hero-pecas.jpg';
import heroTrabalho from '../assets/photos/hero-trabalho.jpg';

export function Hero() {
  const { t } = useLanguage();
  const wa = `https://wa.me/5511947208547?text=${encodeURIComponent(t('whatsapp.defaultMsg'))}`;

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-24 pb-16">

      {/* Subtle yellow glow — right side only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 55% at 80% 48%, rgba(245,168,0,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">

        {/* Eye-line badge */}
        <div className="flex items-center gap-3 mb-9">
          <span className="block w-5 h-px bg-brand-yellow shrink-0" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-yellow opacity-90 select-none">
            {t('hero.badge')}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-11 gap-10 lg:gap-6 items-center">

          {/* ── Left: editorial text ── */}
          <div className="lg:col-span-5">
            <h1
              className="font-display text-[2.5rem] sm:text-[3rem] lg:text-[3.4rem] leading-[1.08] dark:text-white text-gray-900 mb-6 text-balance"
              style={{ letterSpacing: '-0.015em' }}
            >
              {t('hero.title')}
            </h1>

            <p className="text-[0.9375rem] sm:text-base dark:text-zinc-400 text-zinc-600 leading-[1.75] max-w-[400px] mb-10">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-brand-yellow text-brand-black text-sm font-semibold hover:bg-brand-yellow-soft active:scale-95 transition-all duration-200 group"
              >
                {t('hero.cta')}
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <div className="flex items-center gap-1.5 text-[13px] dark:text-zinc-500 text-zinc-500 font-medium">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                {t('hero.location')}
              </div>
            </div>
          </div>

          {/* ── Right: photo composition ── */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="mt-4 lg:mt-0 grid grid-cols-2 lg:grid-cols-5 grid-rows-2 gap-2.5 sm:gap-3 h-[320px] sm:h-[420px] lg:h-[490px]">
              {/* Large left cell — mecânico trabalhando (identidade da oficina) */}
              <figure className="col-span-1 row-span-2 lg:col-span-3 relative rounded-2xl overflow-hidden bg-zinc-900 border dark:border-brand-border border-brand-soft-border">
                <img
                  src={heroDestaque}
                  alt="Mecânico da Edinho Câmbio de costas, com a camiseta da oficina, trabalhando na transmissão de um carro"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: '58% 50%' }}
                  width={900}
                  height={1170}
                  fetchPriority="high"
                  decoding="async"
                />
              </figure>

              {/* Top-right — peças: engrenagens do câmbio */}
              <figure className="col-span-1 row-span-1 lg:col-span-2 relative rounded-2xl overflow-hidden bg-zinc-900 border dark:border-brand-border border-brand-soft-border">
                <img
                  src={heroPecas}
                  alt="Engrenagens e eixos do câmbio desmontados sobre a bancada"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: '50% 50%' }}
                  width={700}
                  height={910}
                  loading="lazy"
                  decoding="async"
                />
              </figure>

              {/* Bottom-right — trabalho: montagem no elevador */}
              <figure className="col-span-1 row-span-1 lg:col-span-2 relative rounded-2xl overflow-hidden bg-zinc-900 border dark:border-brand-border border-brand-soft-border">
                <img
                  src={heroTrabalho}
                  alt="Mãos do mecânico segurando o flange do câmbio ao lado do elevador da oficina"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: '50% 50%' }}
                  width={700}
                  height={906}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
          </div>

        </div>

        {/* Trust strip */}
        <div className="mt-14 pt-7 border-t dark:border-brand-border border-brand-soft-border flex flex-wrap gap-x-10 gap-y-3">
          {[
            'Avaliações de 5 estrelas no Google',
            'Atendimento especializado',
            'Mogi das Cruzes, SP',
          ].map(item => (
            <div
              key={item}
              className="flex items-center gap-2 text-[12.5px] dark:text-zinc-500 text-zinc-500 font-medium"
            >
              <span
                className="w-1 h-1 rounded-full bg-brand-yellow inline-block shrink-0"
                aria-hidden="true"
              />
              {item}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
