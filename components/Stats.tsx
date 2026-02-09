
import React from 'react';
import { STATS } from '../constants';

const Stats: React.FC = () => {
  return (
    <section className="py-16 bg-white dark:bg-stone-900 border-y border-stone-100 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat, index) => (
          <div key={index} className="text-center group">
            <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-1 group-hover:scale-110 transition-transform">{stat.value}</div>
            <div className="text-[10px] md:text-xs font-bold text-stone-500 uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
