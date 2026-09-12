import React, { useState } from 'react';
import { ArrowRight, Mail, FileDown, Shield, Server, Layout, Camera } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Hero({ onOpenAdmin }) {
  const { profile } = usePortfolio();
  const [imgSrc, setImgSrc] = useState(profile.photo.src);

  // Synchronisation si la photo change dans le context
  React.useEffect(() => {
    setImgSrc(profile.photo.src);
  }, [profile.photo.src]);

  const handleImageError = () => {
    if (imgSrc !== profile.photo.fallback) {
      setImgSrc(profile.photo.fallback);
    }
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Halo lumineux d'arrière-plan sobre */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] bg-blue-500/10 dark:bg-blue-600/10 blur-3xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Colonne Gauche : Présentation et Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            
            {/* Badge de statut professionnel */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800/60 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{profile.role}</span>
            </div>

            {/* Nom complet */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
              {profile.name}
            </h1>

            {/* Accroche professionnelle fidèle */}
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
              {profile.headline}
            </p>

            {/* Boutons d'action principaux */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all shadow-md hover:shadow-blue-500/25"
              >
                <span>Voir mes projets</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-gray-700 dark:text-gray-200 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 active:scale-95 transition-all border border-gray-200 dark:border-gray-700"
              >
                <Mail className="w-4 h-4" />
                <span>Me contacter</span>
              </a>

              <a
                href={profile.contact.cvPath}
                download="CV_Abdoul_Fatao_Savadogo.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <FileDown className="w-4 h-4" />
                <span>Télécharger le CV</span>
              </a>
            </div>

            {/* Domaines d'expertise clés */}
            <div className="mt-10 pt-8 border-t border-gray-200/70 dark:border-gray-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs font-medium text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-1.5">
                <Layout className="w-4 h-4 text-sky-500" />
                <span>Frontend (React, JS, Tailwind)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Server className="w-4 h-4 text-blue-500" />
                <span>Backend (Java, Spring Boot)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-indigo-500" />
                <span>Réseaux (L2 RIT) & Cybersécurité</span>
              </div>
            </div>

          </div>

          {/* Colonne Droite : Photo de Profil avec cadre moderne */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              
              {/* Cercle d'aura lumineuse subtile */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-3xl blur-md opacity-30 group-hover:opacity-60 transition duration-500" />

              {/* Conteneur principal de l'image */}
              <div 
                onClick={onOpenAdmin}
                title="Cliquez pour modifier votre photo de profil"
                className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-gray-200 dark:border-gray-700/80 bg-white dark:bg-dark-card shadow-xl cursor-pointer group"
              >
                <img
                  src={imgSrc}
                  alt={profile.photo.alt}
                  onError={handleImageError}
                  className="w-full h-full object-cover object-center transition duration-500 group-hover:scale-105"
                />

                {/* Overlay au survol invitant à changer la photo */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-4 text-center">
                  <Camera className="w-8 h-8 mb-2 animate-bounce" />
                  <span className="text-xs font-semibold bg-black/60 px-3 py-1 rounded-full">
                    Changer ma photo
                  </span>
                </div>
                
                {/* Petit badge flottant en bas de l'image */}
                <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl backdrop-blur-md bg-white/90 dark:bg-gray-900/90 border border-gray-200/80 dark:border-gray-800 flex items-center justify-between text-xs pointer-events-none">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="font-semibold text-gray-800 dark:text-gray-200">
                      Burkina Faso
                    </span>
                  </div>
                  <span className="text-[11px] text-gray-500 dark:text-gray-400">
                    ODC & L2 RIT
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
