import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import { ScreenshotImage } from './DeviceMockup';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { lang, t } = useLanguage();
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);

  return (
    <article className="group flex flex-col h-full rounded-2xl bg-white border border-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden">
      {/* Clean screenshot area with NO overlapping badges */}
      <Link
        to={`/portfolio/${project.slug}`}
        className="block bg-cream/60 p-3 sm:p-4 border-b border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset"
        aria-label={`${project.name} - ${t.common.viewCaseStudy}`}
      >
        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-white shadow-sm">
          <ScreenshotImage
            src={project.screenshotUrl}
            alt={`${project.name} ${project.typeLabel[lang]} interface preview`}
            title={project.name}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      </Link>

      {/* Card content */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-light text-forest text-xs font-semibold">
            {project.typeLabel[lang]}
          </span>
          {hasLiveUrl && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold hover:bg-emerald-100 transition-colors"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {t.common.liveLabel}
            </a>
          )}
        </div>

        <h3 className="font-display font-bold text-xl text-forest leading-snug mb-2">
          <Link
            to={`/portfolio/${project.slug}`}
            className="hover:text-brand transition-colors"
          >
            {project.name}
          </Link>
        </h3>

        <p className="text-sm sm:text-[15px] text-muted leading-relaxed mb-4 flex-1">
          {project.shortDescription[lang]}
        </p>

        <p className="text-xs text-muted/90 font-medium mb-5">
          {project.techStack.join(' · ')}
        </p>

        <div className="pt-4 border-t border-border mt-auto flex items-center justify-between gap-3">
          <Link
            to={`/portfolio/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
          >
            <span>{t.common.viewCaseStudy}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          {hasLiveUrl && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-forest/75 hover:text-forest transition-colors"
            >
              {t.common.visitLive}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
