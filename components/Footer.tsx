
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-xl font-bold font-display text-primary">Vaishnavii.</div>
        <p className="text-sm text-stone-500">
          &copy; {new Date().getFullYear()} Vaishnavi
        </p>
        <div className="flex gap-8 text-sm font-semibold">
          <a className="hover:text-primary transition-colors" href="https://www.linkedin.com/in/vaishnavisrinivas16/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="hover:text-primary transition-colors" href="https://www.instagram.com/_vaixxhh_/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
