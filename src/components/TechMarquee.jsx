import React from 'react';

const items = [
  'Orange Digital Center',
  'Angular',
  'React',
  'Java',
  'Spring Boot',
  'PostgreSQL',
  'Tailwind CSS',
  'Postman',
  'Git & GitHub',
  'IST — Licence 3 RSI',
];

export default function TechMarquee() {
  const looped = [...items, ...items];

  return (
    <section
      aria-label="Technologies et institutions"
      className="bg-[#0D1520] border-b border-[#56B4F5]/14 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-10">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#8DA6BE] shrink-0 lg:w-52">
          Stack &amp; Parcours
        </p>

        <div className="marquee-wrapper w-full overflow-hidden">
          <div className="marquee-track items-center gap-10 sm:gap-14">
            {looped.map((name, idx) => (
              <span
                key={`${name}-${idx}`}
                className="font-display font-semibold text-sm sm:text-base text-[#DCE7F2]/80 hover:text-[#56B4F5] transition-colors whitespace-nowrap select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
