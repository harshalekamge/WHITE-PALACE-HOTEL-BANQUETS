
import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, centered = true, light = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      {subtitle && (
        <span className="text-royalGold text-sm font-bold tracking-[0.3em] uppercase mb-2 block">
          {subtitle}
        </span>
      )}
      <h2 className={`font-serif text-3xl md:text-5xl font-bold mb-4 ${light ? 'text-white' : 'text-deepCharcoal'}`}>
        {title}
      </h2>
      <div className={`h-1 w-24 bg-royalGold ${centered ? 'mx-auto' : 'mr-auto'}`}></div>
    </div>
  );
};

export default SectionHeading;
