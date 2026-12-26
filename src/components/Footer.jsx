import React from 'react';
import { ArrowUp } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Footer({ onOpenAdmin }) {
  const { profile } = usePortfolio();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070B11] border-t border-[#56B4F5]/14 py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-[#56B4F5]/14">
          <div>
            <p className="font-display font-bold text-white text-lg">{profile.name}</p>
            <p className="text-xs sm:text-sm text-[#8DA6BE] mt-1">
              {profile.role} — Ouagadougou, Burkina Faso
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-[#A9BACB]">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              className="hover:text-white transition-colors"
            >
              Email
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Retourner en haut de la page"
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#56B4F5] transition-colors"
            >
              <span>Haut</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6B8299]">
          <p>© {currentYear} {profile.name}</p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-[#6B8299] hover:text-[#56B4F5] transition-colors"
          >
            Administration
          </button>
        </div>
      </div>
    </footer>
  );
}
