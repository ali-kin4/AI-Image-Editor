
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full max-w-7xl p-4 text-center md:text-left">
      <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-pink">
        Nano Banana AI Photo Editor
      </h1>
      <p className="text-secondary-text mt-2">Bring your creative visions to life. Describe an edit, and let AI do the rest.</p>
    </header>
  );
};

export default Header;
