import { useSearchParams } from 'react-router-dom';
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { mapServiceParamToProjectType } from '../lib/validation';
import { SITE_CONFIG, buildWhatsAppUrl } from '../lib/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { ProjectRequestForm } from '../components/ProjectRequestForm';

export default function ContactPage() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialService = mapServiceParamToProjectType(searchParams.get('service'));
  const whatsappUrl = buildWhatsAppUrl(t.common.whatsappGreeting);

  return (
    <>
      <SeoHead
        title={t.meta.contact.title}
        description={t.meta.contact.description}
        path="/contact"
      />

      {/* Page hero */}
      <section className="bg-forest text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-accent mb-3">
              {t.contactPage.kicker}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight tracking-tight mb-5">
              {t.contactPage.title}
            </h1>
            <div aria-hidden="true" className="h-1.5 w-16 rounded-full bg-accent mb-6" />
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-[65ch]">
              {t.contactPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Two-column layout */}
      <section className="py-14 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Form */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-border p-6 sm:p-8 lg:p-10 shadow-sm">
              <h2 className="font-display font-bold text-2xl text-forest mb-6">
                {t.form.title}
              </h2>
              <ProjectRequestForm
                key={initialService}
                initialService={initialService}
                sourcePage="/contact"
              />
            </div>

            {/* Right: Direct contact forest-green card */}
            <aside className="lg:col-span-5 rounded-2xl bg-forest text-white p-6 sm:p-8 lg:p-10 shadow-lg space-y-8">
              <div>
                <h2 className="font-display font-bold text-2xl text-white mb-2">
                  {t.contactPage.directTitle}
                </h2>
                <p className="text-sm text-white/80 leading-relaxed">
                  {t.contactPage.directSubtitle}
                </p>
              </div>

              <ul className="space-y-5">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 group"
                  >
                    <span className="w-10 h-10 rounded-full bg-white/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-forest transition-colors">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white/70">
                        {t.contactPage.whatsappLabel}
                      </p>
                      <p className="text-base font-semibold text-white group-hover:text-accent transition-colors">
                        {SITE_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-start gap-3.5 group"
                  >
                    <span className="w-10 h-10 rounded-full bg-white/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-forest transition-colors">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white/70">
                        {t.contactPage.emailLabel}
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-white break-all group-hover:text-accent transition-colors">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 group"
                  >
                    <span className="w-10 h-10 rounded-full bg-white/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-forest transition-colors">
                      <Instagram className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white/70">
                        {t.contactPage.instagramLabel}
                      </p>
                      <p className="text-base font-semibold text-white group-hover:text-accent transition-colors">
                        {SITE_CONFIG.instagramHandle}
                      </p>
                    </div>
                  </a>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-white/10 text-accent flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white/70">
                      {t.contactPage.locationLabel}
                    </p>
                    <p className="text-base font-semibold text-white">
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="flex items-center gap-2.5 rounded-xl bg-white/10 px-4 py-3 text-sm text-white/90">
                <Clock className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>{t.contactPage.responseNote}</span>
              </div>

              <div className="pt-6 border-t border-white/15">
                <h3 className="font-display font-bold text-lg text-white mb-4">
                  {t.contactPage.nextStepsTitle}
                </h3>
                <ol className="space-y-4">
                  {t.contactPage.nextSteps.map((item) => (
                    <li key={item.step} className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-accent text-forest font-display font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white">{item.title}</p>
                        <p className="text-xs text-white/75 leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-forest font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.common.chatWhatsApp}</span>
              </a>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
