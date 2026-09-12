import React from 'react';
import { FolderCode, Plus } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectCard from './ProjectCard';

export default function Projects({ onOpenAdmin }) {
  const { projects } = usePortfolio();
  const hasProjects = projects && projects.length > 0;

  return (
    <section id="projects" className="py-16 md:py-24 bg-gray-50/50 dark:bg-[#0d1424]/50 border-t border-b border-gray-200/50 dark:border-gray-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
            Réalisations
          </h2>
          <p className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Mes Projets
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Applications web, APIs REST et architectures développées au fil de mon parcours.
          </p>
        </div>

        {/* Grille des projets ou état sobre d'attente */}
        {hasProjects ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id || project.title} project={project} />
            ))}
          </div>
        ) : (
          <div className="max-w-xl mx-auto text-center p-8 sm:p-12 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-dark-card shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-5">
              <FolderCode className="w-7 h-7" />
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Projets en cours de finalisation
            </h3>
            
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              Mes projets récents sont actuellement en cours de préparation et de documentation. Ils seront mis en ligne très prochainement avec leurs codes sources et démonstrations.
            </p>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Publier un premier projet</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
