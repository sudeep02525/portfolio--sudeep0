'use client';

import { useState } from 'react';

export default function Navbar() {
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const goToSection = (sectionName) => {
    
    const section = document.getElementById(sectionName);
    
    
    if (section) {
      section.scrollIntoView({ 
        behavior: 'smooth',  
      });
    }
    
   
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-lg z-50 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
         
          <div 
            className="text-2xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent cursor-pointer"
            onClick={() => goToSection('home')}
          >
            Portfolio
          </div>

         
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => goToSection('home')}
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => goToSection('about')}
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              About
            </button>
            <button
              onClick={() => goToSection('skills')}
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              Skills
            </button>
            <button
              onClick={() => goToSection('contact')}
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              Contact
            </button>
          </div>

          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-indigo-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

      
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => goToSection('home')}
                className="text-gray-700 hover:text-indigo-600 font-medium transition-colors text-left"
              >
                Home
              </button>
              <button
                onClick={() => goToSection('about')}
                className="text-gray-700 hover:text-indigo-600 font-medium transition-colors text-left"
              >
                About
              </button>
              <button
                onClick={() => goToSection('skills')}
                className="text-gray-700 hover:text-indigo-600 font-medium transition-colors text-left"
              >
                Skills
              </button>
              <button
                onClick={() => goToSection('contact')}
                className="text-gray-700 hover:text-indigo-600 font-medium transition-colors text-left"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}