import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Smooth scroll helper to navigate on the landing page
  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-ivory/90 backdrop-blur-md border-b border-sand px-6 py-4 md:px-12 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <span className="font-display font-semibold text-xl tracking-tight text-obsidian">
            LifeRoute
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-sage group-hover:scale-150 transition-transform duration-300"></span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => scrollToSection('overview')}
            className="text-stone hover:text-obsidian text-sm font-medium tracking-wide transition-colors duration-200"
          >
            Overview
          </button>
          <button 
            onClick={() => scrollToSection('how-it-works')}
            className="text-stone hover:text-obsidian text-sm font-medium tracking-wide transition-colors duration-200"
          >
            How it works
          </button>
          <button 
            onClick={() => scrollToSection('insights')}
            className="text-stone hover:text-obsidian text-sm font-medium tracking-wide transition-colors duration-200"
          >
            Insights
          </button>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button 
            onClick={() => scrollToSection('cta')}
            className="bg-obsidian text-ivory text-xs uppercase tracking-widest font-semibold px-5 py-2.5 rounded-none hover:bg-moss transition-colors duration-300 border border-obsidian hover:border-moss"
          >
            Explore LifeRoute
          </button>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-obsidian p-1 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-ivory border-b border-sand shadow-lg flex flex-col px-6 py-6 space-y-4 animate-fade-in">
          <button 
            onClick={() => scrollToSection('overview')}
            className="text-stone hover:text-obsidian text-left text-base font-medium py-2 border-b border-sand/50"
          >
            Overview
          </button>
          <button 
            onClick={() => scrollToSection('how-it-works')}
            className="text-stone hover:text-obsidian text-left text-base font-medium py-2 border-b border-sand/50"
          >
            How it works
          </button>
          <button 
            onClick={() => scrollToSection('insights')}
            className="text-stone hover:text-obsidian text-left text-base font-medium py-2 border-b border-sand/50"
          >
            Insights
          </button>
          <button 
            onClick={() => scrollToSection('cta')}
            className="w-full bg-obsidian text-ivory text-center text-xs uppercase tracking-widest font-semibold py-3 hover:bg-moss transition-colors duration-300"
          >
            Explore LifeRoute
          </button>
        </div>
      )}
    </nav>
  );
}
