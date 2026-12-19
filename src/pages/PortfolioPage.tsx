import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PROJECTS, type ProjectCategory } from '../data/projects';
import { SeoHead } from '../components/SeoHead';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';

type FilterValue = 'all' | ProjectCategory;

const FILTER_KEYS: FilterValue[] = [
  'all',
  'website',
  'web-system',
  'mobile-app',
  'e-commerce',
];

export default function PortfolioPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <>
      <SeoHead
        title={t.meta.portfolio.title}
        description={t.meta.portfolio.description}
        path="/portfolio"
      />

      {/* Page hero */}
      <section className="bg-forest text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-accent mb-3">
              {t.portfolioPage.kicker}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight tracking-tight mb-5">
              {t.portfolioPage.title}
            </h1>
            <div aria-hidden="true" className="h-1.5 w-16 rounded-full bg-accent mb-6" />
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-[65ch]">
              {t.portfolioPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Project Grid */}
      <section className="py-14 sm:py-20 bg-cream min-h-[55vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter projects by type"
            className="flex flex-wrap items-center gap-2 mb-10"
          >
            {FILTER_KEYS.map((key) => {
              const active = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(key)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-forest text-white shadow-sm'
                      : 'bg-white text-forest border border-border hover:bg-brand-light'
                  }`}
                >
                  {t.portfolioPage.filters[key]}
                </button>
              );
            })}
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl bg-white border border-border p-12 text-center max-w-2xl mx-auto">
              <p className="text-muted text-base mb-6">{t.portfolioPage.emptyState}</p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold text-sm transition-colors"
              >
                <span>{t.common.getQuote}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProjects.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.04} className="h-full">
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
