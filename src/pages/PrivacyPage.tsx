import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SeoHead } from '../components/SeoHead';

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        title={t.meta.privacy.title}
        description={t.meta.privacy.description}
        path="/privacy"
      />

      <section className="bg-forest text-white py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-accent mb-3">
            {t.privacyPage.kicker}
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight mb-4">
            {t.privacyPage.title}
          </h1>
          <div aria-hidden="true" className="h-1.5 w-16 rounded-full bg-accent mb-5" />
          <p className="text-sm text-white/75">{t.privacyPage.updated}</p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <p className="text-base sm:text-lg text-ink leading-relaxed max-w-[65ch]">
            {t.privacyPage.intro}
          </p>

          <div className="space-y-8">
            {t.privacyPage.sections.map((section) => (
              <div
                key={section.title}
                className="rounded-2xl bg-cream/60 border border-border p-6 sm:p-8"
              >
                <h2 className="font-display font-bold text-xl text-forest mb-3">
                  {section.title}
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed max-w-[65ch]">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.contact}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
