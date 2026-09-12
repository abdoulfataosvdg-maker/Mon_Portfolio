import React from 'react';
import { Github, ExternalLink, FolderGit2 } from 'lucide-react';

export default function ProjectCard({ project }) {
  const { title, description, technologies, githubUrl, demoUrl } = project;

  const hasGithub = Boolean(githubUrl && githubUrl.trim() !== "");
  const hasDemo = Boolean(demoUrl && demoUrl.trim() !== "");

  return (
    <div className="flex flex-col h-full rounded-2xl bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border p-6 shadow-sm hover:shadow-md hover:border-blue-500/40 transition-all duration-200 group">
      
      {/* Haut de carte : Titre et Icône */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400">
            <FolderGit2 className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {title}
          </h3>
        </div>
      </div>

      {/* Description courte */}
      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6 flex-grow">
        {description}
      </p>

      {/* Technologies utilisées (badges) */}
      {technologies && technologies.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-6">
          {technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-gray-100 text-gray-700 dark:bg-gray-800/80 dark:text-gray-300 border border-gray-200/50 dark:border-gray-700/50"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* Boutons d'actions GitHub et Démo */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-800 mt-auto">
        {hasGithub ? (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-gray-900 text-white dark:bg-gray-800 dark:hover:bg-gray-700 hover:bg-gray-800 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Code source</span>
          </a>
        ) : null}

        {hasDemo ? (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Démo en direct</span>
          </a>
        ) : null}

        {!hasGithub && !hasDemo && (
          <span className="text-xs text-gray-400 italic">
            Liens non publiés
          </span>
        )}
      </div>

    </div>
  );
}
