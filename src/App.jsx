import React, { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminModal from './components/AdminModal';
import AdminLoginModal from './components/AdminLoginModal';
import AdminButton from './components/AdminButton';

function PortfolioApp() {
  const { isDark, toggleTheme } = useTheme();
  const { isAdminAuthenticated } = usePortfolio();

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleAdminTrigger = () => {
    if (isAdminAuthenticated) {
      setIsAdminOpen(true);
    } else {
      setIsLoginOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoginOpen(false);
    setIsAdminOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-[#0a0f1d] text-gray-900 dark:text-gray-100 selection:bg-blue-500 selection:text-white">
      {/* Barre de navigation */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} onOpenAdmin={handleAdminTrigger} />

      {/* Contenu principal */}
      <main className="flex-grow">
        <Hero onOpenAdmin={handleAdminTrigger} />
        <About />
        <Skills />
        <Projects onOpenAdmin={handleAdminTrigger} />
        <Contact />
      </main>

      {/* Pied de page */}
      <Footer />

      {/* Bouton d'accès sécurisé à l'administration */}
      <AdminButton onOpen={handleAdminTrigger} />

      {/* Modale d'authentification par mot de passe */}
      <AdminLoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSuccess={handleLoginSuccess}
      />

      {/* Modale d'administration (accessible uniquement après authentification) */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioApp />
    </PortfolioProvider>
  );
}
