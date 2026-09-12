import React from 'react';
import { ArrowUp } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Footer() {
  const { profile } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800/80 bg-white/50 dark:bg-[#0a0f1d] py-10 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Identité */}
        <div className="text-center sm:text-left">
          <p className="font-bold text-gray-900 dark:text-white text-sm">
            {profile.name}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {profile.role} — {currentYear}. Tous droits réservés.
          </p>
        </div>

        {/* Bouton retour en haut */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Retourner en haut de la page"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 p-2 rounded-lg border border-gray-200 dark:border-gray-800 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Haut de page</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
