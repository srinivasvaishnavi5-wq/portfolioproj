import React from 'react';
import profileImage from '@/images/1770217094586.png';

const Hero: React.FC = () => {
  return (
    <header className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <span className="inline-block px-4 py-1.5 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-full text-xs font-semibold uppercase tracking-wider text-primary">
            Content Strategist & Writer
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
            I'm Vaishnavi, a <span className="text-primary border-b-4 border-primary/20">content</span> strategist.
          </h1>
          <p className="text-lg text-stone-600 dark:text-stone-400 max-w-lg leading-relaxed">
            I specialize in blending the art of storytelling with the precision of data to build brands that don't just speak, but resonate and convert.
          </p>
          <div className="flex items-center gap-4 pt-4">
            <a
              className="px-8 py-4 bg-primary text-white font-bold rounded-full hover:scale-105 transition-transform shadow-xl shadow-primary/20"
              href="#portfolio"
            >
              View My Work
            </a>
          </div>
        </div>
        <div className="flex-1 relative w-full max-w-md md:max-w-none">
          <div className="bg-[#E7E5E4] w-full aspect-square rounded-[100px] overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl">
            <img
              alt="Vaishnavi Professional Portrait"
              className="w-full h-full object-cover grayscale contrast-110 -rotate-3 hover:rotate-0 transition-transform duration-500 scale-110"
              src={profileImage}
            />
          </div>
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-white dark:bg-stone-800 rounded-full flex items-center justify-center shadow-xl border border-stone-100 dark:border-stone-700">
            <span className="material-symbols-outlined text-primary scale-150">edit_note</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
