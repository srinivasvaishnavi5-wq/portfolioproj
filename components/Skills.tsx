
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section className="py-24 bg-background-light dark:bg-background-dark overflow-hidden" id="skills">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">My Stack</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">Expertise & Skills</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {SKILLS.map((skill, index) => (
            <span 
              key={index}
              className="px-6 py-3 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-full font-semibold text-primary shadow-sm hover:border-primary hover:shadow-primary/10 transition-all cursor-default text-sm md:text-base"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
