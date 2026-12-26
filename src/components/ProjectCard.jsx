import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

export default function ProjectCard({ project, featured = false }) {
  const { title, category, period, description, technologies = [], image, githubUrl, demoUrl } =
    project;

  if (featured) {
    return (
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-8 sm:py-10 border-t border-b border-[#56B4F5]/16">
        <div className="lg:col-span-6 overflow-hidden rounded-xl bg-[#0D1622] border border-[#56B4F5]/22 domain-frame group">
          {image ? (
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full aspect-[4/3] bg-[#0F1824] flex items-center justify-center">
              <span className="font-display font-bold text-2xl text-white/30">{title}</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <span className="text-[#56B4F5] font-medium">{category || 'Projet'}</span>
            {period && <span className="text-[#8DA6BE]">{period}</span>}
          </div>

          <h3 className="font-display font-extrabold text-white text-3xl sm:text-4xl tracking-tight leading-tight">
            {title}
          </h3>

          <p className="text-sm sm:text-base text-[#C2D1E0] leading-relaxed">{description}</p>

          {technologies.length > 0 && (
            <p className="text-xs sm:text-sm font-medium text-[#8DA6BE] pt-1">
              {technologies.join(' · ')}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-3">
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-display font-semibold bg-[#2A82C9] text-white hover:bg-[#3898EC] active:scale-[0.98] transition-all"
              >
                <Github className="w-4 h-4" />
                <span>Consulter le dépôt GitHub</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-sm text-[#A9BACB] border-b border-[#56B4F5]/35 pb-0.5">
                <Github className="w-4 h-4 text-[#56B4F5]" />
                <span>Dépôt GitHub en cours de préparation</span>
              </span>
            )}

            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-display font-semibold bg-white text-[#0A0F16] hover:bg-[#E6F2FC] active:scale-[0.98] transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Voir en ligne</span>
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col border-t border-[#56B4F5]/16 pt-6 pb-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs mb-2">
        <span className="text-[#56B4F5] font-medium">{category || 'Projet'}</span>
        {period && <span className="text-[#8DA6BE]">{period}</span>}
      </div>

      <h3 className="font-display font-bold text-white text-xl sm:text-2xl mb-3">{title}</h3>

      <p className="text-sm text-[#C2D1E0] leading-relaxed mb-4 flex-grow">{description}</p>

      {technologies.length > 0 && (
        <p className="text-xs text-[#8DA6BE] mb-5">{technologies.join(' · ')}</p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        {githubUrl ? (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#56B4F5] transition-colors underline underline-offset-4 decoration-[#56B4F5]/35 hover:decoration-[#56B4F5]"
          >
            <Github className="w-4 h-4" />
            <span>Code source GitHub</span>
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 text-xs text-[#8DA6BE]">
            <Github className="w-3.5 h-3.5 text-[#56B4F5]" />
            <span>Lien GitHub à venir</span>
          </span>
        )}

        {demoUrl && (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#56B4F5] transition-colors underline underline-offset-4 decoration-[#56B4F5]/35 hover:decoration-[#56B4F5]"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Démonstration</span>
          </a>
        )}
      </div>
    </article>
  );
}
