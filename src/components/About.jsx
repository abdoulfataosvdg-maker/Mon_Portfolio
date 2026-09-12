import React from 'react';
import { GraduationCap, Code2, ShieldAlert, Rocket } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function About() {
  const { profile } = usePortfolio();

  const iconMap = {
    "Formation Full Stack": Code2,
    "Licence 2 Réseaux & Télécoms": GraduationCap,
    "Cybersécurité": ShieldAlert,
    "Vision Entrepreneuriale": Rocket,
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-gray-50/50 dark:bg-[#0d1424]/50 border-t border-b border-gray-200/50 dark:border-gray-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
            Présentation
          </h2>
          <p className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            À propos de moi
          </p>
        </div>

        {/* Corps de la présentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Texte descriptif */}
          <div className="lg:col-span-6 space-y-4 text-base text-gray-600 dark:text-gray-300 leading-relaxed">
            {profile.about.summary.map((paragraph, index) => (
              <p key={index} className="bg-white/60 dark:bg-gray-800/30 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Cartes synthétiques des piliers */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.about.highlights.map((item, idx) => {
              const IconComponent = iconMap[item.title] || Code2;
              return (
                <div 
                  key={idx}
                  className="p-5 rounded-xl bg-white dark:bg-dark-card border border-gray-200/80 dark:border-dark-border hover:border-blue-500/40 transition-all shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1">
                    {item.organization}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
