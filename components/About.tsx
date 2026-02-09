
import React from 'react';
import { EXPERIENCES } from '../constants';
import profileImage from '@/images/1770217094586.png';

const About: React.FC = () => {
  return (
    <section className="py-24 bg-pattern" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 w-full flex justify-center">
            <div className="relative max-w-md w-full">
              <div className="aspect-square bg-primary/20 rounded-full overflow-hidden flex items-center justify-center">
                <img
                  alt="Vaishnavi Content Strategist"
                  className="w-[90%] h-[90%] object-cover rounded-full shadow-inner"
                  src={profileImage}
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -z-10 -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl"></div>
            </div>
          </div>
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">About Me</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold">The mind behind the strategy</h2>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-lg">
                I don't believe in "post and hope" , every piece of content must have a purpose. Whether it's to educate, entertain, or convert, I craft strategies that bridge the gap between business goals and human emotions.
              </p>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-display">Experience</h3>
              <div className="space-y-8 border-l-2 border-stone-200 dark:border-stone-700 pl-8">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="relative">
                    <div className={`absolute -left-[41px] top-1 w-4 h-4 rounded-full border-4 border-background-light dark:border-background-dark ${exp.isCurrent ? 'bg-primary' : 'bg-stone-300 dark:bg-stone-600'}`}></div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                      <h4 className="font-bold text-lg">{exp.role} at {exp.company}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${exp.isCurrent ? 'text-primary border-primary/20' : 'text-stone-400 border-stone-200 dark:border-stone-700'}`}>
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-stone-600 dark:text-stone-400">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
