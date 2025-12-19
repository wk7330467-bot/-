
import React from 'react';
import { NAV_ITEMS } from '../constants.tsx';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-8 md:px-12 mix-blend-difference">
      <div className="text-3xl md:text-4xl font-black tracking-tighter hover:italic transition-all duration-500 cursor-default">
        KKW
      </div>
      <div className="flex space-x-6 md:space-x-12">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="text-sm tracking-[0.2em] font-medium hover:opacity-50 transition-opacity duration-300"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
