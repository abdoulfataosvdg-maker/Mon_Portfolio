import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollProgress } from '../hooks/useReveal';

export default function Navbar({ onOpenAdmin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { profile } = usePortfolio();
  const { progress, scrollY } = useScrollProgress();

  const isScrolled = scrollY > 48;

  const navLinks = [
    { name: 'À propos', href: '#about' },
    { name: 'Parcours', href: '#parcours' },
    { name: 'Compétences', href: '#skills' },
    { name: 'Projets', href: '#projects' },
  ];

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none origin-left bg-gradient-to-r from-[#174E7D] via-[#2A82C9] to-[#56B4F5]"
        style={{ transform: `scaleX(${progress})` }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#070C13]/92 backdrop-blur-lg border-b border-[#56B4F5]/15 py-3.5 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.85)]'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <a
            href="#accueil"
            className="font-display font-bold tracking-tight text-white text-base sm:text-lg hover:text-[#56B4F5] transition-colors whitespace-nowrap"
          >
            Abdoul Fatao Savadogo
          </a>

          <div className="hidden md:flex items-center gap-7 lg:gap-8">
            <nav className="flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#CBD6E2]">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="nav-underline hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              className="px-4 py-2 rounded-md text-sm font-display font-semibold bg-[#2A82C9] text-white hover:bg-[#3898EC] active:scale-[0.98] transition-all whitespace-nowrap"
            >
              Me contacter
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-11 h-11 rounded-md bg-[#0F1824]/85 border border-[#56B4F5]/30 flex items-center justify-center text-white active:scale-95 transition-transform"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div onClick={closeMenu} className="absolute inset-0 bg-[#04070B]/82 backdrop-blur-sm" />

        <div
          className={`absolute top-20 left-4 right-4 rounded-xl bg-[#0D1622] border border-[#56B4F5]/25 p-5 shadow-2xl transition-all duration-300 ease-out ${
            mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <nav className="flex flex-col divide-y divide-white/[0.08]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="py-3.5 px-1 text-base font-display font-semibold text-white/90 hover:text-[#56B4F5] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="mt-5 pt-5 border-t border-white/10 flex flex-col gap-3">
            <a
              href="#contact"
              onClick={closeMenu}
              className="w-full py-3 rounded-md text-center text-sm font-display font-semibold bg-[#2A82C9] text-white hover:bg-[#3898EC] transition-colors"
            >
              Me contacter
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={profile.contact.cvPath}
                download="CV_Abdoul_Fatao_Savadogo.pdf"
                onClick={closeMenu}
                className="py-2.5 rounded-md text-center text-xs font-medium text-[#CBD6E2] border border-[#56B4F5]/25 hover:bg-white/[0.05] transition-colors"
              >
                Télécharger CV
              </a>

              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  onOpenAdmin();
                }}
                className="py-2.5 rounded-md text-center text-xs font-medium text-[#94A6B8] border border-white/12 hover:bg-white/[0.05] transition-colors"
              >
                Administration
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
