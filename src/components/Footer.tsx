import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SERVICES } from '../data/services';
import { SITE_CONFIG, buildWhatsAppUrl } from '../lib/siteConfig';

export function Footer() {
  const { lang, t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.common.whatsappGreeting);

  return (
    <footer className="bg-forest text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/15">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="inline-flex items-center gap-3 mb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            >
              <img
                src="/brand/logo-mark-white.svg"
                alt={t.common.logoAlt}
                className="h-12 w-12 shrink-0"
                width={48}
                height={48}
                loading="lazy"
              />
              <span className="font-display font-extrabold text-lg text-white leading-tight">
                {SITE_CONFIG.companyName}
              </span>
            </Link>
            <p className="text-sm text-white/80 leading-relaxed mb-4 max-w-[36ch]">
              {t.footer.blurb}
            </p>
            <p className="text-sm font-semibold text-accent">
              {t.common.tagline}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-display font-bold text-base text-white mb-4">
              {t.footer.quickLinksTitle}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="text-white/80 hover:text-accent transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/80 hover:text-accent transition-colors">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-white/80 hover:text-accent transition-colors">
                  {t.nav.portfolio}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/80 hover:text-accent transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 hover:text-accent transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* The 6 services */}
          <div>
            <h2 className="font-display font-bold text-base text-white mb-4">
              {t.footer.servicesTitle}
            </h2>
            <ul className="space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-white/80 hover:text-accent transition-colors"
                  >
                    {service.title[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-display font-bold text-base text-white mb-4">
              {t.footer.contactTitle}
            </h2>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 text-white/85 hover:text-accent transition-colors"
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-start gap-2.5 text-white/85 hover:text-accent transition-colors break-all"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-white/85">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li className="pt-1">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${SITE_CONFIG.instagramHandle}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>{SITE_CONFIG.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/75">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-accent transition-colors">
              {t.footer.privacyLink}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
