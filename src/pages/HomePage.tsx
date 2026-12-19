import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Cpu,
  HeadphonesIcon,
  Lightbulb,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ThumbsUp,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { buildWhatsAppUrl } from '../lib/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/ServiceIcon';
import { LaptopMockup, TabletMockup } from '../components/DeviceMockup';
import { ProjectCard } from '../components/ProjectCard';

const TRUST_ICONS = [ShieldCheck, Lightbulb, ThumbsUp, Clock] as const;
const WHY_ICONS = [MapPin, MessageCircle, Cpu, HeadphonesIcon] as const;

export default function HomePage() {
  const { lang, t } = useLanguage();
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);
  const heroLaptopProject = PROJECTS[0]; // UjenziLink
  const heroTabletProject = PROJECTS[2]; // Tours Connect
  const whatsappUrl = buildWhatsAppUrl(t.common.whatsappGreeting);

  return (
    <>
      <SeoHead title={t.meta.home.title} description={t.meta.home.description} path="/" />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream/70 via-white to-white pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        {/* Subtle decorative shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-light blur-2xl opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -left-20 w-64 h-64 rounded-full bg-accent/15 blur-2xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero copy */}
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-brand mb-4">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.home.hero.kicker}</span>
              </p>

              <h1 className="font-display font-extrabold text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.08] tracking-tight text-forest mb-5">
                {t.home.hero.headline}
              </h1>

              <div aria-hidden="true" className="h-1.5 w-16 rounded-full bg-accent mb-6" />

              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[60ch] mb-4">
                {t.home.hero.subheadline}
              </p>

              <p className="text-sm font-semibold text-forest mb-8">
                {t.common.tagline}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold text-base transition-colors shadow-md shadow-brand/15 whitespace-nowrap"
                >
                  <span>{t.home.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white hover:bg-brand-light text-forest border border-forest/20 font-semibold text-base transition-colors whitespace-nowrap"
                >
                  <span>{t.home.hero.secondaryCta}</span>
                </Link>
              </div>
            </div>

            {/* Hero Dual Device Mockup */}
            <div className="lg:col-span-6 relative">
              <div className="relative pt-2 pb-10 sm:pb-12 pr-0 sm:pr-6">
                <LaptopMockup
                  src={heroLaptopProject.screenshotUrl}
                  alt={`${heroLaptopProject.name} platform preview`}
                  title={heroLaptopProject.name}
                  loading="eager"
                />
                <div className="hidden sm:block absolute -bottom-2 right-0 w-[44%] max-w-[260px]">
                  <TabletMockup
                    src={heroTabletProject.screenshotUrl}
                    alt={`${heroTabletProject.name} platform preview`}
                    title={heroTabletProject.name}
                    loading="eager"
                  />
                </div>
              </div>
              <p className="mt-2 text-xs text-muted text-center lg:text-right">
                {t.home.hero.mockupCaption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Strip */}
      <section aria-label="Core commitments" className="bg-forest text-white py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {t.home.trust.items.map((item, idx) => {
              const Icon = TRUST_ICONS[idx];
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-accent shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-base text-white leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-sm text-white/75 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Services Grid (Exactly 6 Services) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <SectionHeading
                kicker={t.home.services.kicker}
                title={t.home.services.title}
                subtitle={t.home.services.subtitle}
              />
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover shrink-0 transition-colors"
              >
                <span>{t.home.services.exploreAll}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05}>
                <article className="h-full flex flex-col rounded-2xl bg-white border border-border p-6 sm:p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  <ServiceIcon name={service.icon} />
                  <h3 className="font-display font-bold text-xl text-forest mt-5 mb-2.5">
                    {service.title[lang]}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-muted leading-relaxed flex-1 mb-5">
                    {service.shortDescription[lang]}
                  </p>
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover transition-colors mt-auto"
                  >
                    <span>{t.common.learnMore}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Projects */}
      <section className="py-16 sm:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <SectionHeading
                kicker={t.home.featured.kicker}
                title={t.home.featured.title}
                subtitle={t.home.featured.subtitle}
              />
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-forest hover:bg-forest-soft text-white text-sm font-semibold transition-colors shrink-0 whitespace-nowrap"
              >
                <span>{t.common.viewAllProjects}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.06} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How We Work */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker={t.home.process.kicker}
              title={t.home.process.title}
              subtitle={t.home.process.subtitle}
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {t.home.process.steps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-brand-light/60 border border-border p-6 sm:p-7">
                  <span className="inline-block font-display font-extrabold text-3xl text-brand tabular-nums mb-3">
                    {step.number}
                  </span>
                  <h3 className="font-display font-bold text-xl text-forest mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why TAS */}
      <section className="py-16 sm:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeading
                  kicker={t.home.why.kicker}
                  title={t.home.why.title}
                  subtitle={t.home.why.subtitle}
                />
                <div className="mt-8">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
                  >
                    <span>{t.nav.about} TAS</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.home.why.points.map((point, idx) => {
                const Icon = WHY_ICONS[idx];
                return (
                  <Reveal key={point.title} delay={idx * 0.05}>
                    <div className="h-full rounded-2xl bg-white border border-border p-6 shadow-sm">
                      <div className="w-11 h-11 rounded-full bg-brand-light flex items-center justify-center text-brand mb-4">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-forest mb-2">
                        {point.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA Banner */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-forest text-white px-6 py-14 sm:px-12 sm:py-16 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-72 h-72 rounded-full bg-brand/30 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-accent/15 blur-2xl"
              />
              <div className="relative max-w-2xl mx-auto">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-4">
                  {t.home.ctaBanner.title}
                </h2>
                <div aria-hidden="true" className="mx-auto h-1 w-14 rounded-full bg-accent mb-5" />
                <p className="text-base sm:text-lg text-white/85 leading-relaxed mb-8">
                  {t.home.ctaBanner.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-forest font-bold text-base transition-colors"
                  >
                    <span>{t.home.ctaBanner.primaryCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-base transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{t.home.ctaBanner.whatsappCta}</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
