import React, { useEffect } from 'react';
import { PORTFOLIO_ITEMS } from '../constants';

const Portfolio: React.FC = () => {
  // Triple the items for smooth infinite scrolling
  const scrollItems = [...PORTFOLIO_ITEMS, ...PORTFOLIO_ITEMS, ...PORTFOLIO_ITEMS];

  useEffect(() => {
    // Trigger Instagram embed processing
    if ((window as any).instgrm) {
      (window as any).instgrm.Embeds.process();
    }
  }, []);

  return (
    <section className="py-24 overflow-hidden" id="portfolio">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Instagram Feed</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold">Our client stories in action.</h2>
          </div>
        </div>
      </div>
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-infinite-scroll gap-6 w-max py-4">
          {scrollItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
            >
              <div className="w-[328px] flex-shrink-0">
                <div
                  className="rounded-3xl overflow-hidden shadow-lg border border-stone-200 dark:border-stone-700 bg-white"
                  dangerouslySetInnerHTML={{ __html: item.embedHtml }}
                />
              </div>
            </div>
          ))}
        </div>
        {/* Gradients for fading edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background-light dark:from-background-dark to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background-light dark:from-background-dark to-transparent z-10"></div>
      </div>
    </section>
  );
};

export default Portfolio;
