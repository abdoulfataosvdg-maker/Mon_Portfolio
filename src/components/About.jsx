import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import MotionBlock from './MotionBlock';

export default function About() {
  const { profile } = usePortfolio();

  return (
    <>
      {/* À propos + Domaines avec les VRAIES photos originales bleues */}
      <section id="about" className="py-20 sm:py-28 bg-[#0A0F16]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <MotionBlock className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="font-display font-extrabold text-white tracking-[-0.025em] leading-[1.08] text-3xl sm:text-4xl lg:text-[2.7rem]">
                  Allier développement web et maîtrise des systèmes réseau.
                </h2>
                <div className="w-20 h-[2px] bg-[#2A82C9] mt-4" />
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#C2D1E0] leading-relaxed">
                {profile.about.summary.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <dl className="pt-6 mt-6 border-t border-[#56B4F5]/18 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#7F9AB5] mb-1">
                    Formation principale
                  </dt>
                  <dd className="font-medium text-white">Licence 3 RSI — IST Ouagadougou</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#7F9AB5] mb-1">
                    Spécialisation web
                  </dt>
                  <dd className="font-medium text-white">Orange Digital Center</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#7F9AB5] mb-1">
                    Localisation
                  </dt>
                  <dd className="font-medium text-white">
                    {profile.contact.location}, Burkina Faso
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#7F9AB5] mb-1">
                    Langues parlées
                  </dt>
                  <dd className="font-medium text-white">
                    {(profile.languages || []).join(', ')}
                  </dd>
                </div>
              </dl>
            </MotionBlock>

            {/* Exact original blue domain photos supplied by the user */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <MotionBlock delay={80}>
                  <figure className="group relative overflow-hidden rounded-xl bg-[#0D1622] border border-[#56B4F5]/22 domain-frame">
                    <img
                      src="/images/domain-dev.jpg"
                      alt="Développement Full Stack et applications web"
                      loading="lazy"
                      className="w-full aspect-[4/5] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#060B12]/95 via-[#060B12]/55 to-transparent">
                      <p className="font-display font-bold text-white text-base sm:text-lg leading-tight">
                        Développement Full Stack
                      </p>
                      <p className="text-xs text-[#9ED0F5] mt-1">
                        Angular, React, Java et Spring Boot
                      </p>
                    </figcaption>
                  </figure>
                </MotionBlock>

                <MotionBlock delay={160}>
                  <figure className="group relative overflow-hidden rounded-xl bg-[#0D1622] border border-[#56B4F5]/22 domain-frame">
                    <img
                      src="/images/domain-cyber-clean.jpg"
                      alt="Cybersécurité et protection des systèmes"
                      loading="lazy"
                      className="w-full aspect-[4/5] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#060B12]/95 via-[#060B12]/55 to-transparent">
                      <p className="font-display font-bold text-white text-base sm:text-lg leading-tight">
                        Cybersécurité
                      </p>
                      <p className="text-xs text-[#9ED0F5] mt-1">
                        Sécurité applicative et résilience des systèmes
                      </p>
                    </figcaption>
                  </figure>
                </MotionBlock>
              </div>

              <MotionBlock delay={220}>
                <figure className="group relative overflow-hidden rounded-xl bg-[#0D1622] border border-[#56B4F5]/22 domain-frame">
                  <img
                    src="/images/domain-network.jpg"
                    alt="Réseaux informatiques et télécommunications"
                    loading="lazy"
                    className="w-full aspect-[16/9] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#060B12]/95 via-[#060B12]/50 to-transparent">
                    <p className="font-display font-bold text-white text-base sm:text-lg leading-tight">
                      Réseaux &amp; Télécommunications
                    </p>
                    <p className="text-xs text-[#9ED0F5] mt-1">
                      Licence 3 RSI — IST · Protocoles, routage et infrastructures
                    </p>
                  </figcaption>
                </figure>
              </MotionBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Parcours */}
      <section id="parcours" className="py-20 sm:py-24 bg-[#0D1520] border-t border-[#56B4F5]/14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <MotionBlock className="lg:col-span-6">
              <h2 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-tight mb-2">
                Expériences pratiques
              </h2>
              <div className="w-16 h-[2px] bg-[#2A82C9] mb-8" />

              <div className="divide-y divide-[#56B4F5]/16 border-t border-b border-[#56B4F5]/16">
                {(profile.experiences || []).map((exp) => (
                  <article key={exp.title} className="py-6 sm:py-7">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <h3 className="font-display font-bold text-white text-lg">
                        {exp.title}
                      </h3>
                      <span className="text-xs sm:text-sm text-[#56B4F5] font-medium whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#8DA6BE] mb-3">
                      {exp.organization}
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#C2D1E0] leading-relaxed">
                      {exp.tasks.map((task) => (
                        <li key={task}>{task}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </MotionBlock>

            <MotionBlock delay={100} className="lg:col-span-6">
              <h2 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-tight mb-2">
                Formations académiques
              </h2>
              <div className="w-16 h-[2px] bg-[#2A82C9] mb-8" />

              <div className="divide-y divide-[#56B4F5]/16 border-t border-b border-[#56B4F5]/16">
                {(profile.education || []).map((edu) => (
                  <article
                    key={edu.degree}
                    className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  >
                    <div>
                      <h3 className="font-display font-bold text-white text-base sm:text-lg leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-[#9DB3C9] mt-1">{edu.school}</p>
                    </div>
                    <span className="text-xs sm:text-sm text-[#56B4F5] font-medium whitespace-nowrap">
                      {edu.period}
                    </span>
                  </article>
                ))}
              </div>
            </MotionBlock>
          </div>
        </div>
      </section>
    </>
  );
}
