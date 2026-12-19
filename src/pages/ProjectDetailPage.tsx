import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PROJECTS } from '../data/projects';
import { SeoHead } from '../components/SeoHead';
import { LaptopMockup, PhoneMockup, TabletMockup } from '../components/DeviceMockup';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <>
        <SeoHead
          title={t.meta.notFound.title}
          description={t.meta.notFound.description}
          path={`/portfolio/${slug || ''}`}
        />
        <section className="py-24 bg-cream">
          <div className="max-w-xl mx-auto px-4 text-center">
            <h1 className="font-display font-extrabold text-3xl text-forest mb-4">
              {t.portfolioPage.notFoundTitle}
            </h1>
            <p className="text-muted mb-8">{t.portfolioPage.notFoundText}</p>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.common.backToPortfolio}</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);
  const serviceParam = project.category === 'web-system' ? 'web-system' : 'website';

  return (
    <>
      <SeoHead
        title={`${project.name} | ${t.nav.portfolio} | Tanzania Apps Solutions`}
        description={project.shortDescription[lang]}
        path={`/portfolio/${project.slug}`}
      />

      {/* Header */}
      <section className="bg-forest text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-accent transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.common.backToPortfolio}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 text-accent text-xs font-semibold">
              {project.typeLabel[lang]}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight mb-4">
            {project.name}
          </h1>
          <div aria-hidden="true" className="h-1.5 w-16 rounded-full bg-accent mb-5" />
          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-3xl">
            {project.shortDescription[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to={`/contact?service=${serviceParam}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-hover text-forest font-bold text-sm sm:text-base transition-colors"
            >
              <span>{t.common.startSimilar}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            {hasLiveUrl && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm sm:text-base transition-colors"
              >
                <span>{t.common.visitLive}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Device Showcase */}
      <section className="py-12 sm:py-16 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {project.mockupDevice === 'phone' ? (
            <PhoneMockup
              src={project.screenshotUrl}
              alt={`${project.name} interface preview`}
              title={project.name}
              loading="eager"
            />
          ) : project.mockupDevice === 'tablet' ? (
            <TabletMockup
              src={project.screenshotUrl}
              alt={`${project.name} interface preview`}
              title={project.name}
              loading="eager"
              className="max-w-2xl mx-auto"
            />
          ) : (
            <LaptopMockup
              src={project.screenshotUrl}
              alt={`${project.name} interface preview`}
              title={project.name}
              loading="eager"
            />
          )}
          <p className="mt-6 text-xs text-muted text-center">
            {t.portfolioPage.screenshotDisclaimer}
          </p>
        </div>
      </section>

      {/* Case Study Content */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-display font-bold text-2xl text-forest mb-3">
                  {t.portfolioPage.overviewLabel}
                </h2>
                <div aria-hidden="true" className="h-1 w-10 rounded-full bg-accent mb-4" />
                <p className="text-base text-muted leading-relaxed max-w-[65ch]">
                  {project.overview[lang]}
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-2xl text-forest mb-3">
                  {t.portfolioPage.challengeLabel}
                </h2>
                <div aria-hidden="true" className="h-1 w-10 rounded-full bg-accent mb-4" />
                <p className="text-base text-muted leading-relaxed max-w-[65ch]">
                  {project.challenge[lang]}
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-2xl text-forest mb-4">
                  {t.portfolioPage.builtLabel}
                </h2>
                <ul className="space-y-3.5">
                  {project.features[lang].map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 w-6 h-6 rounded-full bg-brand-light text-brand flex items-center justify-center shrink-0"
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </span>
                      <span className="text-sm sm:text-[15px] text-ink leading-relaxed">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-2xl bg-cream border border-border p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="font-display font-bold text-base text-forest mb-3">
                    {t.portfolioPage.techStackLabel}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg bg-white border border-border text-sm font-medium text-forest"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <h3 className="font-display font-bold text-lg text-forest mb-2">
                    {t.home.ctaBanner.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-5">
                    {t.home.ctaBanner.subtitle}
                  </p>
                  <Link
                    to={`/contact?service=${serviceParam}`}
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold text-sm transition-colors"
                  >
                    <span>{t.common.startSimilar}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
