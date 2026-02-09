
import React, { useEffect, useState } from 'react';

const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggle = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <button 
      onClick={toggle}
      className="fixed bottom-8 right-8 w-14 h-14 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-full shadow-2xl flex items-center justify-center text-stone-800 dark:text-stone-200 hover:scale-110 active:scale-95 transition-all z-[60]"
      aria-label="Toggle theme"
    >
      <span className="material-symbols-outlined text-2xl">
        {isDark ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  );
};

export default ThemeToggle;
