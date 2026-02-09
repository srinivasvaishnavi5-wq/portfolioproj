
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold font-display text-primary">Vaishnavii.</div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a className="hover:text-primary transition-colors" href="#services">Services</a>
          <a className="hover:text-primary transition-colors" href="#about">About</a>
          <a className="hover:text-primary transition-colors" href="#portfolio">Works</a>
          <a className="hover:text-primary transition-colors" href="#skills">Skills</a>
        </div>
        <a
          className="px-6 py-2.5 bg-primary text-white font-semibold rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all"
          href="#contact"
        >
          Let's Connect
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
