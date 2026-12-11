import { MapPin, Clock, MessageCircle, Phone, ExternalLink } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../contexts/LanguageContext';

export function Contact() {
  const { t } = useLanguage();
  const refLeft  = useScrollReveal<HTMLDivElement>();
  const refRight = useScrollReveal<HTMLDivElement>();

  const wa = `https://wa.me/5511947208547?text=${encodeURIComponent(t('whatsapp.defaultMsg'))}`;
  const mapUrl = 'https://maps.app.goo.gl/MXu34MRvaMzJnD6P8?g_st=ac';

    const info = [
    {
      icon: MessageCircle,
      label: t('contact.whatsapp'),
      content: (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[0.9375rem] dark:text-zinc-300 text-zinc-700 hover:text-brand-yellow dark:hover:text-brand-yellow transition-colors"
        >
          (11) 94720-8547
        </a>
      ),
    },
    {
      icon: Phone,
      label: t('contact.phone'),
      content: (
        <a
          href="tel:+5511472144459"
          className="text-[0.9375rem] dark:text-zinc-300 text-zinc-700 hover:text-brand-yellow dark:hover:text-brand-yellow transition-colors"
        >
          (11) 4721-4459
        </a>
      ),
    },
    {
      icon: MapPin,
      label: t('contact.address'),
      content: (
        <p className="text-[0.9375rem] dark:text-zinc-300 text-zinc-700 leading-snug">
          Rua Thuller, 35, Jardim Universo<br />
          Mogi das Cruzes – SP
        </p>
      ),
    },
    {
      icon: Clock,
      label: t('contact.hours'),
      content: (
        <p className="text-[0.9375rem] dark:text-zinc-300 text-zinc-700 leading-snug">
          {t('days.mon-fri')}<br />
          8h às 12h &middot; 13h30 às 18h
        </p>
      ),
    },
  ];

  return (
    <section id="contact" className="py-28">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Info column */}
          <div ref={refLeft} className="flex flex-col">
            <span className="rule" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-yellow mb-4 select-none">
              {t('contact.label')}
            </p>
            <h2
              className="font-display text-[2.1rem] sm:text-[2.4rem] leading-[1.12] dark:text-white text-gray-900 mb-12"
              style={{ letterSpacing: '-0.01em' }}
            >
              {t('contact.title')}
            </h2>

            <div className="flex flex-col gap-9">
              {info.map(({ icon: Icon, label, content }) => (
                <div key={label} className="flex gap-5">
                  <div className="mt-0.5 w-9 h-9 shrink-0 rounded-lg dark:bg-brand-surface bg-brand-soft flex items-center justify-center dark:border dark:border-brand-border border border-brand-soft-border">
                    <Icon className="w-4 h-4 text-brand-yellow" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest dark:text-zinc-500 text-zinc-400 mb-1">
                      {label}
                    </p>
                    {content}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map column */}
          <div
            ref={refRight}
            className="relative rounded-2xl overflow-hidden dark:bg-brand-surface bg-brand-soft dark:border dark:border-brand-border border border-brand-soft-border min-h-[380px] lg:min-h-0"
          >
            <iframe
              src="https://maps.google.com/maps?q=Edinho+C%C3%A2mbio+Mogi+das+Cruzes+Rua+Thuller+35&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Edinho Câmbio"
            />

            {/* Overlay button */}
            <div className="absolute bottom-4 inset-x-4">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl dark:bg-brand-black/80 bg-white/90 backdrop-blur-md text-[13px] font-semibold dark:text-white text-gray-900 hover:text-brand-yellow dark:hover:text-brand-yellow transition-colors shadow-lg border dark:border-brand-border border-white/60"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                {t('contact.mapBtn')}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
