import React from 'react';
import { BenvoloLogo } from './Logo.tsx';

const Header: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:justify-start md:space-x-10">
          <div className="flex justify-start lg:w-0 lg:flex-1">
            <a href="#" className="flex items-center gap-2 group">
              <BenvoloLogo className="w-10 h-10 drop-shadow-sm group-hover:scale-110 transition-transform duration-300" />
              <span className="text-2xl font-bold tracking-tight text-primary-blue">Benvolo</span>
            </a>
          </div>
          <nav className="hidden md:flex space-x-10">
            <a 
              href="#features" 
              onClick={(e) => handleScroll(e, 'features')}
              className="text-base font-medium text-gray-500 hover:text-primary-blue transition-colors"
            >
              Features
            </a>
            <a 
              href="#how-it-works" 
              onClick={(e) => handleScroll(e, 'how-it-works')}
              className="text-base font-medium text-gray-500 hover:text-primary-blue transition-colors"
            >
              How it Works
            </a>
            <a 
              href="#faq" 
              onClick={(e) => handleScroll(e, 'faq')}
              className="text-base font-medium text-gray-500 hover:text-primary-blue transition-colors"
            >
              FAQ
            </a>
          </nav>
          <div className="hidden md:flex items-center justify-end md:flex-1 lg:w-0">
            <a 
              href="#waitlist" 
              onClick={(e) => handleScroll(e, 'waitlist')}
              className="ml-8 whitespace-nowrap inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-primary-blue hover:bg-opacity-90 transition-all"
            >
              Request Access
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;