import React from 'react';
import { Lock, Unlock } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function AdminButton({ onOpen }) {
  const { isAdminAuthenticated } = usePortfolio();

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        type="button"
        onClick={onOpen}
        title={isAdminAuthenticated ? 'Espace Admin (Déverrouillé)' : 'Accès Administrateur'}
        className={`flex items-center gap-2 px-3.5 py-2.5 rounded-full text-xs font-display font-semibold backdrop-blur-xl active:scale-95 transition-all duration-300 border shadow-xl ${
          isAdminAuthenticated
            ? 'bg-emerald-600/90 hover:bg-emerald-500 text-white border-emerald-400/40'
            : 'bg-[#141417]/90 hover:bg-[#FF5A1F] text-white/80 hover:text-white border-white/12 hover:border-[#FF5A1F]'
        }`}
      >
        {isAdminAuthenticated ? (
          <>
            <Unlock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Éditer</span>
          </>
        ) : (
          <>
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Admin</span>
          </>
        )}
      </button>
    </div>
  );
}
