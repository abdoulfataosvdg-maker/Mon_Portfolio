import React from 'react';
import { Lock, Unlock, Shield } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function AdminButton({ onOpen }) {
  const { isAdminAuthenticated } = usePortfolio();

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        type="button"
        onClick={onOpen}
        title={isAdminAuthenticated ? "Espace Admin (Déverrouillé)" : "Accès réservé Administrateur"}
        className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold shadow-lg active:scale-95 transition-all duration-200 border ${
          isAdminAuthenticated 
            ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-400/40 shadow-emerald-500/20'
            : 'bg-gray-900/90 dark:bg-gray-800/95 hover:bg-gray-900 text-gray-200 border-gray-700 shadow-black/30'
        }`}
      >
        {isAdminAuthenticated ? (
          <>
            <Unlock className="w-3.5 h-3.5 text-emerald-300" />
            <span className="hidden sm:inline">Modifier mon profil</span>
          </>
        ) : (
          <>
            <Lock className="w-3.5 h-3.5 text-gray-400" />
            <span className="hidden sm:inline">Accès Admin</span>
          </>
        )}
      </button>
    </div>
  );
}
