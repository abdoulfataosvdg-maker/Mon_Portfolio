import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import MotionBlock from './MotionBlock';

export default function Skills() {
  const { skills } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((group) => (group.id || group.category) === activeCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-[#0A0F16] border-t border-[#56B4F5]/14"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <MotionBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display font-extrabold text-white tracking-[-0.025em] text-3xl sm:text-4xl lg:text-[2.7rem] leading-tight">
              Compétences techniques
            </h2>
            <div className="w-20 h-[2px] bg-[#2A82C9] mt-3.5" />
            <p className="text-sm sm:text-base text-[#9DB3C9] mt-4 leading-relaxed">
              Technologies pratiquées au cours de ma formation à l&apos;Orange Digital Center, de ma
              Licence 3 RSI à l&apos;IST et de mes projets personnels.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les compétences par domaine"
            className="flex flex-wrap gap-x-5 gap-y-2 border-b border-[#56B4F5]/18 pb-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`relative pb-2 -mb-[9px] text-sm font-medium transition-colors whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'text-white border-b-2 border-[#2A82C9]'
                  : 'text-[#8DA6BE] hover:text-white'
              }`}
            >
              Toutes
            </button>

            {skills.map((group) => {
              const key = group.id || group.category;
              const isActive = activeCategory === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(key)}
                  className={`relative pb-2 -mb-[9px] text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-white border-b-2 border-[#2A82C9]'
                      : 'text-[#8DA6BE] hover:text-white'
                  }`}
                >
                  {group.category}
                </button>
              );
            })}
          </div>
        </MotionBlock>

        <div
          key={activeCategory}
          className="divide-y divide-[#56B4F5]/16 border-t border-b border-[#56B4F5]/16 animate-panel-switch"
        >
          {filteredSkills.map((group) => (
            <div
              key={group.id || group.category}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <h3 className="font-display font-bold text-xl text-white">
                  {group.category}
                </h3>
                <p className="text-sm text-[#8DA6BE] mt-2 leading-relaxed">
                  {group.description}
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {group.items && group.items.length > 0 ? (
                  group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="transition-transform duration-200 hover:translate-x-1"
                    >
                      <h4 className="font-display font-semibold text-base text-white">
                        {skill.name}
                      </h4>
                      {skill.description && (
                        <p className="text-sm text-[#A9BACB] mt-1 leading-relaxed">
                          {skill.description}
                        </p>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-[#8DA6BE]">
                    Compétences en cours de consolidation.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
