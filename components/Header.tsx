
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
        AI Professional Headshot Generator
      </h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
        Transform your casual photos into stunning corporate headshots, perfect for LinkedIn and your professional portfolio.
      </p>
    </header>
  );
};
