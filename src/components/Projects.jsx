import React from 'react';
import { Github } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectCard from './ProjectCard';
import MotionBlock from './MotionBlock';

export default function Projects() {
  const { projects, profile } = usePortfolio();
  const hasProjects = projects && projects.length > 0;
  const featuredProject = hasProjects ? projects[0] : null;
  const additionalProjects = hasProjects ? projects.slice(1) : [];

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-[#0D1520] border-t border-[#56B4F5]/14"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <MotionBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display font-extrabold text-white tracking-[-0.025em] text-3xl sm:text-4xl lg:text-[2.7rem] leading-tight">
              Projets réalisés
            </h2>
            <div className="w-20 h-[2px] bg-[#2A82C9] mt-3.5" />
            <p className="text-sm sm:text-base text-[#9DB3C9] mt-4 leading-relaxed">
              Une sélection de travaux concrets développés en formation et en autonomie.
            </p>
          </div>

          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#56B4F5] transition-colors underline underline-offset-4 decoration-[#56B4F5]/35 hover:decoration-[#56B4F5] self-start md:self-auto"
          >
            <Github className="w-4 h-4" />
            <span>Voir mon profil GitHub</span>
          </a>
        </MotionBlock>

        {featuredProject ? (
          <MotionBlock delay={80}>
            <ProjectCard project={featuredProject} featured />

            {additionalProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 mt-8">
                {additionalProjects.map((project) => (
                  <ProjectCard key={project.id || project.title} project={project} />
                ))}
              </div>
            )}
          </MotionBlock>
        ) : (
          <div className="py-12 border-t border-b border-[#56B4F5]/16 text-sm sm:text-base text-[#A9BACB]">
            Les projets récents sont en cours de documentation et seront publiés ici avec leurs
            dépôts GitHub.
          </div>
        )}

        <MotionBlock delay={120}>
          <p className="mt-8 text-sm text-[#8DA6BE] max-w-2xl leading-relaxed">
            D&apos;autres projets développés récemment sont en cours de mise en ligne sur GitHub et
            rejoindront cette page avec leur documentation technique et leurs liens de démonstration.
          </p>
        </MotionBlock>
      </div>
    </section>
  );
}
