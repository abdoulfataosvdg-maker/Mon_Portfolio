import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Mail } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollProgress } from '../hooks/useReveal';

export default function Hero() {
  const { profile } = usePortfolio();
  const { scrollY } = useScrollProgress();
  const [imgSrc, setImgSrc] = useState(profile.photo?.src || '/profile.jpg');
  const [hasCustomPhoto, setHasCustomPhoto] = useState(
    Boolean(profile.photo?.src && profile.photo.src.startsWith('data:image/'))
  );

  useEffect(() => {
    const src = profile.photo?.src || '/profile.jpg';
    setImgSrc(src);
    setHasCustomPhoto(src.startsWith('data:image/'));
  }, [profile.photo?.src]);

  const handlePhotoLoad = () => setHasCustomPhoto(true);
  const handlePhotoError = () => setHasCustomPhoto(false);

  const parallaxY = Math.min(scrollY * 0.1, 45);

  return (
    <section
      id="accueil"
      className="relative w-full hero-midnight-bg border-b border-[#56B4F5]/18 overflow-hidden"
    >
      {/* Top-left sculptural curved wave matching reference */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 420"
        fill="none"
        className="pointer-events-none absolute -top-12 -left-16 w-[36rem] sm:w-[46rem] lg:w-[54rem] h-auto opacity-85 animate-wave-breath select-none"
      >
        <defs>
          <linearGradient id="steelWave" x1="0%" y1="0%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#9ED0F5" stopOpacity="0.82" />
            <stop offset="32%" stopColor="#3275AA" stopOpacity="0.45" />
            <stop offset="72%" stopColor="#0E2032" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0A0F16" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60,-40 C120,-40 240,145 430,90 C570,48 640,-30 790,-60 L790,0 C650,90 540,185 370,190 C190,195 100,105 -60,260 Z"
          fill="url(#steelWave)"
        />
      </svg>

      {/* Subtle architectural venetian light shadow matching reference */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
        className="pointer-events-none absolute inset-0 hero-blinds"
      />

      {/* Outer precision corner brackets matching reference */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute top-24 right-8 lg:right-12 w-24 h-24 border-t-2 border-r-2 border-[#2A82C9]/75 animate-bracket-draw"
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute bottom-10 left-8 lg:left-12 w-16 h-16 border-b-2 border-l-2 border-[#2A82C9]/75 animate-bracket-draw"
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-16 lg:pb-20 min-h-[100svh] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Architectural Title Block + Identity + Direct Contacts */}
          <div className="lg:col-span-7">
            {/* Bracketed PORTFOLIO title block */}
            <div className="relative inline-block max-w-full px-5 sm:px-7 py-5 sm:py-6 mb-8 animate-bracket-draw">
              {/* Top-left corner bracket */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 w-3/4 h-full border-t-[3px] border-l-[3px] border-[#2A82C9]"
              />
              {/* Complete bottom border + short right closing bracket */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2A82C9]"
              />
              <span
                aria-hidden="true"
                className="absolute top-0 left-[75%] -translate-x-full w-[3px] h-5 bg-[#2A82C9]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 w-[3px] h-5 bg-[#2A82C9]"
              />

              <p className="text-xs sm:text-sm md:text-[15px] font-display font-medium uppercase tracking-[0.28em] text-[#E4ECF5] mb-1.5 sm:mb-2">
                Bienvenue sur mon
              </p>

              <h1 className="font-display font-extrabold uppercase text-white tracking-[0.02em] leading-[0.95] text-[clamp(2.65rem,7.2vw,5.4rem)]">
                Portfolio
              </h1>
            </div>

            {/* Name & Role */}
            <div className="animate-hero-enter" style={{ animationDelay: '140ms' }}>
              <h2 className="font-display font-extrabold uppercase text-white tracking-[0.04em] text-2xl sm:text-3xl lg:text-[2.15rem]">
                {profile.name}
              </h2>

              <div className="w-48 sm:w-64 h-[2px] bg-[#2A82C9] my-3.5" />

              <p className="text-xs sm:text-sm uppercase tracking-[0.14em] text-[#D7E4F0] font-medium leading-relaxed">
                Développeur Full Stack
                <br />
                Réseaux &amp; Systèmes Informatiques (L3 RSI)
              </p>
            </div>

            {/* Action buttons */}
            <div
              className="mt-7 flex flex-wrap items-center gap-3.5 animate-hero-enter"
              style={{ animationDelay: '220ms' }}
            >
              <a
                href="#projects"
                className="px-6 py-3 rounded-md font-display font-semibold text-sm bg-[#2A82C9] text-white hover:bg-[#3898EC] active:scale-[0.98] transition-all"
              >
                Voir mes projets
              </a>

              <a
                href={profile.contact.cvPath}
                download="CV_Abdoul_Fatao_Savadogo.pdf"
                className="px-6 py-3 rounded-md font-display font-semibold text-sm text-white border border-[#56B4F5]/40 bg-[#0D1824]/70 hover:border-[#56B4F5] hover:bg-[#132436] active:scale-[0.98] transition-all"
              >
                Télécharger le CV
              </a>
            </div>

            {/* Contact trio styled cleanly like bottom-left of reference */}
            <ul
              className="mt-9 space-y-2.5 text-xs sm:text-[13px] tracking-[0.06em] uppercase text-[#DCE7F2] animate-hero-enter"
              style={{ animationDelay: '300ms' }}
            >
              {profile.contact.phone && (
                <li>
                  <a
                    href={`tel:${profile.contact.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-3 hover:text-[#56B4F5] transition-colors"
                  >
                    <span className="w-6 h-6 rounded-full bg-white text-[#0A0F16] flex items-center justify-center shrink-0">
                      <Phone className="w-3.5 h-3.5" />
                    </span>
                    <span>{profile.contact.phone}</span>
                  </a>
                </li>
              )}
              {profile.contact.location && (
                <li className="inline-flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-white text-[#0A0F16] flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <span>{profile.contact.location}, Burkina Faso</span>
                </li>
              )}
              <li>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex items-center gap-3 hover:text-[#56B4F5] transition-colors break-all"
                >
                  <span className="w-6 h-6 rounded-full bg-white text-[#0A0F16] flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <span>{profile.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column: Cleanly framed portrait (custom uploaded or /profile.jpg) OR crisp blue studio visual */}
          <div
            className="lg:col-span-5 flex justify-center lg:justify-end animate-hero-enter"
            style={{ animationDelay: '200ms' }}
          >
            <div className="relative w-full max-w-[310px] sm:max-w-[360px] lg:max-w-[400px]">
              {/* Subtle offset steel frame accent */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3 -right-3 w-full h-full border border-[#2A82C9]/45 rounded-xl pointer-events-none"
              />

              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#0D1622] border border-[#56B4F5]/30 shadow-[0_28px_70px_-20px_rgba(12,48,84,0.85)] domain-frame">
                {hasCustomPhoto ? (
                  <img
                    src={imgSrc}
                    alt={profile.photo?.alt || 'Portrait de Abdoul Fatao Savadogo'}
                    onLoad={handlePhotoLoad}
                    onError={handlePhotoError}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                ) : (
                  <>
                    <img
                      src="/images/domain-dev.jpg"
                      alt="Développement Full Stack — Abdoul Fatao Savadogo"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                    {/* Invisible probe checks if /profile.jpg exists in public/ */}
                    <img
                      src={imgSrc}
                      alt=""
                      onLoad={handlePhotoLoad}
                      onError={handlePhotoError}
                      className="hidden"
                    />
                  </>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0F16]/80 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
