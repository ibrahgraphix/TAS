import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/services', label: t.nav.services, end: false },
    { to: '/portfolio', label: t.nav.portfolio, end: false },
    { to: '/about', label: t.nav.about, end: false },
    { to: '/contact', label: t.nav.contact, end: false },
  ];

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-sm transition-shadow duration-200 border-b ${
        scrolled ? 'shadow-md shadow-forest/5 border-border' : 'border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] lg:h-[82px] gap-4">
          {/* Logo: icon 40px mobile, 48px desktop with clear wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg py-1"
            aria-label={t.common.brandName}
          >
            <img
              src="/src/assets/images/Logo.png"
              alt={t.common.logoAlt}
              className="h-10 w-10 lg:h-12 lg:w-12 shrink-0 transition-transform duration-200 group-hover:scale-105"
              width={48}
              height={48}
            />
            <span className="flex flex-col leading-tight">
              <span className="font-display font-extrabold text-forest text-base sm:text-lg tracking-tight whitespace-nowrap">
                Tanzania Apps Solutions
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-brand font-semibold'
                      : 'text-ink/80 hover:text-forest'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-accent"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop right controls */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <div
              role="group"
              aria-label={t.common.languageToggleLabel}
              className="inline-flex items-center rounded-full bg-brand-light p-1 border border-border"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-forest text-white shadow-sm'
                    : 'text-forest/80 hover:text-forest'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('sw')}
                aria-pressed={lang === 'sw'}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'sw'
                    ? 'bg-forest text-white shadow-sm'
                    : 'text-forest/80 hover:text-forest'
                }`}
              >
                SW
              </button>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              {t.common.getQuote}
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={t.common.languageToggleLabel}
              className="inline-flex items-center rounded-full bg-brand-light p-0.5 border border-border"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer ${
                  lang === 'en' ? 'bg-forest text-white' : 'text-forest'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('sw')}
                aria-pressed={lang === 'sw'}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer ${
                  lang === 'sw' ? 'bg-forest text-white' : 'text-forest'
                }`}
              >
                SW
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? t.common.menuClose : t.common.menuOpen}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-border text-forest hover:bg-brand-light transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-border bg-white shadow-lg"
          >
            <nav
              aria-label="Mobile navigation"
              className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-1"
            >
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-light text-forest font-semibold'
                        : 'text-ink hover:bg-cream'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-border">
                <Link
                  to="/contact"
                  className="flex items-center justify-center w-full px-5 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white text-base font-semibold transition-colors"
                >
                  {t.common.getQuote}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
