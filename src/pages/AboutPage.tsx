import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, ShieldCheck, Smartphone, Target, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SeoHead } from '../components/SeoHead';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

const TECH_STACK = [
  'React',
  'TypeScript',
  'Node.js',
  'Golang',
  'PostgreSQL',
  'Supabase',
  'Tailwind CSS',
  'Mobile Frameworks',
];

const VALUE_ICONS = [Compass, ShieldCheck, Smartphone, Users] as const;

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        title={t.meta.about.title}
        description={t.meta.about.description}
        path="/about"
      />

      {/* Page hero */}
      <section className="bg-forest text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-accent mb-3">
              {t.aboutPage.kicker}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight tracking-tight mb-5">
              {t.aboutPage.title}
            </h1>
            <div aria-hidden="true" className="h-1.5 w-16 rounded-full bg-accent mb-6" />
            <p className="text-base sm:text-lg text-white/85 font-medium">
              {t.common.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeading title={t.aboutPage.storyTitle} />
                <div className="mt-8 rounded-2xl bg-brand-light border border-brand/15 p-6">
                  <img
                    src="/brand/logo-full.svg"
                    alt={t.common.logoAlt}
                    className="h-28 w-auto mx-auto"
                    loading="lazy"
                  />
                  <p className="text-center text-sm font-semibold text-forest mt-4">
                    {t.common.location}
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <Reveal delay={0.06}>
                {t.aboutPage.storyParagraphs.map((para) => (
                  <p
                    key={para.slice(0, 24)}
                    className="text-base sm:text-lg text-muted leading-relaxed max-w-[65ch]"
                  >
                    {para}
                  </p>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <Reveal>
              <div className="h-full rounded-2xl bg-white border border-border p-7 sm:p-9 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-brand-light text-brand flex items-center justify-center mb-5">
                  <Target className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="font-display font-bold text-2xl text-forest mb-3">
                  {t.aboutPage.missionTitle}
                </h2>
                <p className="text-base text-muted leading-relaxed">
                  {t.aboutPage.missionText}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="h-full rounded-2xl bg-forest text-white p-7 sm:p-9 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-white/15 text-accent flex items-center justify-center mb-5">
                  <Eye className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="font-display font-bold text-2xl text-white mb-3">
                  {t.aboutPage.visionTitle}
                </h2>
                <p className="text-base text-white/85 leading-relaxed">
                  {t.aboutPage.visionText}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading title={t.aboutPage.valuesTitle} align="center" />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.aboutPage.values.map((val, idx) => {
              const Icon = VALUE_ICONS[idx];
              return (
                <Reveal key={val.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl bg-brand-light/50 border border-border p-6">
                    <div className="w-11 h-11 rounded-full bg-white border border-border text-brand flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-forest mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">{val.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 sm:py-20 bg-cream border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <SectionHeading
              title={t.aboutPage.techTitle}
              subtitle={t.aboutPage.techSubtitle}
              align="center"
            />
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="px-5 py-2.5 rounded-xl bg-white border border-border font-display font-bold text-sm text-forest shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-12">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold text-base transition-colors shadow-sm"
              >
                <span>{t.common.getQuote}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
