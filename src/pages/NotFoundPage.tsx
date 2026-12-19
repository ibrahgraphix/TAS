import { Link } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SeoHead } from '../components/SeoHead';

export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        title={t.meta.notFound.title}
        description={t.meta.notFound.description}
        path="/404"
      />
      <section className="py-24 sm:py-32 bg-cream">
        <div className="max-w-xl mx-auto px-4 text-center">
          <img
            src="/brand/logo-mark.svg"
            alt={t.common.logoAlt}
            className="h-16 w-16 mx-auto mb-6"
            width={64}
            height={64}
          />
          <p className="font-display font-extrabold text-6xl text-brand tabular-nums mb-3">
            {t.notFound.code}
          </p>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-forest mb-4">
            {t.notFound.title}
          </h1>
          <p className="text-muted text-base leading-relaxed mb-8">
            {t.notFound.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold transition-colors"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>{t.notFound.homeCta}</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-brand-light text-forest border border-border font-semibold transition-colors"
            >
              <span>{t.notFound.contactCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
