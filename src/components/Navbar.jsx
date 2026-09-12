import React, { useState } from 'react';
import { Menu, X, FileDown, Lock, Unlock } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { usePortfolio } from '../context/PortfolioContext';

export default function Navbar({ isDark, toggleTheme, onOpenAdmin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { profile, isAdminAuthenticated } = usePortfolio();

  const navLinks = [
    { name: "À propos", href: "#about" },
    { name: "Compétences", href: "#skills" },
    { name: "Projets", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 dark:bg-[#0a0f1d]/85 border-b border-gray-200/80 dark:border-gray-800/80 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Identité / Logo */}
        <a 
          href="#" 
          className="flex items-center gap-2.5 text-base font-bold text-gray-900 dark:text-white tracking-tight hover:opacity-85 transition-opacity"
        >
          <span className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-extrabold text-xs shadow-sm">
            AFS
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
          
          <button
            type="button"
            onClick={onOpenAdmin}
            title={isAdminAuthenticated ? "Espace Admin déverrouillé" : "Accès administrateur (protégé)"}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${
              isAdminAuthenticated
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            {isAdminAuthenticated ? <Unlock className="w-3.5 h-3.5 text-emerald-500" /> : <Lock className="w-3.5 h-3.5 text-gray-400" />}
            <span>{isAdminAuthenticated ? "Admin" : "Admin"}</span>
          </button>

          <a
            href={profile.contact.cvPath}
            download="CV_Abdoul_Fatao_Savadogo.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-sm"
          >
            <FileDown className="w-4 h-4" />
            <span>Mon CV</span>
          </a>
        </div>

        {/* Boutons Mobile */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
          
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Ouvrir le menu de navigation"
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu Déroulant Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-[#0d1424]/95 px-4 pt-3 pb-5 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-gray-100 dark:border-gray-800 space-y-2">
            <button
              type="button"
              onClick={() => { closeMenu(); onOpenAdmin(); }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {isAdminAuthenticated ? <Unlock className="w-3.5 h-3.5 text-emerald-500" /> : <Lock className="w-3.5 h-3.5 text-gray-400" />}
              <span>{isAdminAuthenticated ? "Espace Admin" : "Connexion Administrateur"}</span>
            </button>

            <a
              href={profile.contact.cvPath}
              download="CV_Abdoul_Fatao_Savadogo.pdf"
              onClick={closeMenu}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors"
            >
              <FileDown className="w-4 h-4" />
              <span>Télécharger mon CV (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
