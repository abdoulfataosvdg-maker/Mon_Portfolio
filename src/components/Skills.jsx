import React from 'react';
import { Server, Wrench, Shield, Layout, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Skills() {
  const { skills } = usePortfolio();

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Frontend":
        return <Layout className="w-5 h-5 text-sky-500" />;
      case "Backend":
        return <Server className="w-5 h-5 text-blue-500" />;
      case "Outils & Méthodes":
      case "Outils":
        return <Wrench className="w-5 h-5 text-emerald-500" />;
      case "Réseaux & Cybersécurité":
      case "Réseaux & Sécurité":
        return <Shield className="w-5 h-5 text-indigo-500" />;
      default:
        return <Server className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
            Expertise & Stack
          </h2>
          <p className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Compétences Techniques
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Technologies maîtrisées et en apprentissage continu à l'Orange Digital Center et en Licence 2 RIT.
          </p>
        </div>

        {/* Grille responsive 2x2 des catégories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {skills.map((categoryGroup) => {
            const hasItems = categoryGroup.items && categoryGroup.items.length > 0;

            return (
              <div
                key={categoryGroup.id || categoryGroup.category}
                className="flex flex-col p-6 sm:p-7 rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-sm hover:border-blue-500/40 transition-all duration-200"
              >
                {/* En-tête de la catégorie */}
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800">
                      {getCategoryIcon(categoryGroup.category)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                        {categoryGroup.category}
                      </h3>
                    </div>
                  </div>
                  
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50">
                    {categoryGroup.items.length} {categoryGroup.items.length > 1 ? "compétences" : "compétence"}
                  </span>
                </div>

                {/* Description de la catégorie */}
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-5 leading-relaxed">
                  {categoryGroup.description}
                </p>

                {/* Liste des compétences */}
                <div className="space-y-3 mt-auto">
                  {hasItems ? (
                    categoryGroup.items.map((skill, skillIdx) => (
                      <div
                        key={skillIdx}
                        className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/80 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800/80 hover:bg-gray-100/70 dark:hover:bg-gray-800/70 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">
                            {skill.name}
                          </p>
                          {skill.description && (
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">
                              {skill.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 text-center">
                      Compétences en cours de consolidation.
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
