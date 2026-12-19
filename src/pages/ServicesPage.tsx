import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SERVICES } from '../data/services';
import { SeoHead } from '../components/SeoHead';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceIcon } from '../components/ServiceIcon';
import { Reveal } from '../components/Reveal';

export default function ServicesPage() {
  const { lang, t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <SeoHead
        title={t.meta.services.title}
        description={t.meta.services.description}
        path="/services"
      />

      {/* Page hero */}
      <section className="bg-forest text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-accent mb-3">
              {t.servicesPage.kicker}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight tracking-tight mb-5">
              {t.servicesPage.title}
            </h1>
            <div aria-hidden="true" className="h-1.5 w-16 rounded-full bg-accent mb-6" />
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-[65ch]">
              {t.servicesPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 6 Alternating Detailed Service Sections */}
      <div>
        {SERVICES.map((service, index) => {
          const isAlt = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 py-16 sm:py-20 ${isAlt ? 'bg-cream' : 'bg-white'}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Reveal>
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start ${
                      isAlt ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Narrative column */}
                    <div className={`lg:col-span-6 ${isAlt ? 'lg:order-2' : ''}`}>
                      <div className="flex items-center gap-4 mb-5">
                        <ServiceIcon name={service.icon} size="lg" />
                        <span className="font-display font-extrabold text-lg text-brand tabular-nums">
                          0{index + 1}
                        </span>
                      </div>

                      <h2 className="font-display font-extrabold text-3xl text-forest tracking-tight mb-3">
                        {service.title[lang]}
                      </h2>
                      <div aria-hidden="true" className="h-1 w-12 rounded-full bg-accent mb-5" />

                      <p className="text-base text-muted leading-relaxed mb-6 max-w-[62ch]">
                        {service.fullDescription[lang]}
                      </p>

                      <div className="rounded-2xl bg-brand-light/70 border border-brand/15 p-5 mb-7">
                        <p className="text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
                          {t.servicesPage.idealForLabel}
                        </p>
                        <p className="text-sm text-forest/90 leading-relaxed">
                          {service.idealFor[lang]}
                        </p>
                      </div>

                      <Link
                        to={`/contact?service=${service.formServiceParam}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold text-sm sm:text-base transition-colors shadow-sm"
                      >
                        <span>{t.common.requestService}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>

                    {/* Included deliverables card */}
                    <div className={`lg:col-span-6 ${isAlt ? 'lg:order-1' : ''}`}>
                      <div className="rounded-2xl bg-white border border-border p-6 sm:p-8 shadow-sm">
                        <h3 className="font-display font-bold text-lg text-forest mb-5">
                          {t.servicesPage.includedLabel}
                        </h3>
                        <ul className="space-y-4">
                          {service.included[lang].map((item) => (
                            <li key={item} className="flex items-start gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-0.5 w-6 h-6 rounded-full bg-brand-light text-brand flex items-center justify-center shrink-0"
                              >
                                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                              </span>
                              <span className="text-sm sm:text-[15px] text-ink leading-relaxed">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      {/* FAQ Accordion */}
      <section className="py-16 sm:py-24 bg-white border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker={t.servicesPage.faq.kicker}
              title={t.servicesPage.faq.title}
              align="center"
            />
          </Reveal>

          <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-white overflow-hidden shadow-sm">
            {t.servicesPage.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-cream/50 transition-colors cursor-pointer"
                  >
                    <span className="font-display font-bold text-base sm:text-lg text-forest">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-brand shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm sm:text-[15px] text-muted leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
