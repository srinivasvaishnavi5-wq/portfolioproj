
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-white dark:bg-stone-900/50" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Services</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">Comprehensive content solutions for your brand.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className={`group p-8 bg-background-light dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-3xl hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 ${service.span ? 'lg:col-span-2' : ''}`}
            >
              <div className="w-12 h-12 bg-white dark:bg-stone-700 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                <span className="material-symbols-outlined text-2xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{service.title}</h3>
              <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
