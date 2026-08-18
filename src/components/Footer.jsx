import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  const [isTriggered, setIsTriggered] = useState(false);
  const hoverTimer = useRef(null);
  const dismissTimer = useRef(null);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleMouseEnter = () => {
    if (isTriggered) return;
    
    // Trigger Easter egg after 2 seconds of continuous hover
    hoverTimer.current = setTimeout(() => {
      setIsTriggered(true);
      
      // Auto-dismiss the Easter egg after 8 seconds
      dismissTimer.current = setTimeout(() => {
        setIsTriggered(false);
      }, 8000);
    }, 2000);
  };

  const handleMouseLeave = () => {
    // Clear timer if mouse leaves before 2 seconds trigger threshold
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current);
    }
  };

  // Clean up timers on component unmount
  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
      if (dismissTimer.current) clearTimeout(dismissTimer.current);
    };
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-obsidian text-stone border-t border-sand/15 py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Footer Brand Logo */}
        <div className="flex items-center space-x-2">
          <span className="font-display font-medium text-base text-ivory tracking-tight">
            LifeRoute
          </span>
          <span className="h-1 w-1 rounded-full bg-sage"></span>
        </div>

        {/* Footer Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
          <button 
            onClick={() => scrollToSection('overview')}
            className="text-stone hover:text-ivory text-xs uppercase tracking-wider font-semibold transition-colors duration-200"
          >
            Overview
          </button>
          <button 
            onClick={() => scrollToSection('how-it-works')}
            className="text-stone hover:text-ivory text-xs uppercase tracking-wider font-semibold transition-colors duration-200"
          >
            How it works
          </button>
          <button 
            onClick={() => scrollToSection('insights')}
            className="text-stone hover:text-ivory text-xs uppercase tracking-wider font-semibold transition-colors duration-200"
          >
            Insights
          </button>
          <button 
            onClick={() => {}}
            className="text-stone hover:text-ivory text-xs uppercase tracking-wider font-semibold transition-colors duration-200 cursor-not-allowed"
            title="Preview Demonstration"
          >
            Privacy
          </button>
          <button 
            onClick={() => {}}
            className="text-stone hover:text-ivory text-xs uppercase tracking-wider font-semibold transition-colors duration-200 cursor-not-allowed"
            title="Preview Demonstration"
          >
            Contact
          </button>
        </div>

        {/* Copyright notice and Easter Egg */}
        <div className="text-[10px] text-stone/50 font-mono tracking-wide flex items-center space-x-2">
          <span>&copy; {currentYear} LifeRoute. All rights reserved.</span>
          <span className="text-stone/20 select-none">|</span>
          
          <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="relative inline-block cursor-default"
          >
            {/* The hidden trigger dot */}
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-stone/20 hover:bg-sage/40 transition-colors duration-500"></span>

            {isTriggered && (
              <>
                {/* Floating secret message container */}
                <div className="absolute bottom-6 right-0 w-44 bg-obsidian border border-sand/20 p-3 shadow-xl z-20 select-none">
                  <div className="flex items-center space-x-1.5 mb-1.5">
                    <span className="h-1 w-1 rounded-full bg-sage animate-ping"></span>
                    <span className="font-bold text-[8px] uppercase tracking-widest text-stone">Access Unlocked</span>
                  </div>
                  <p className="text-[10px] text-sage font-mono leading-relaxed mb-3">
                    "You weren't supposed to find this."
                  </p>
                  
                  {/* Mini constellation SVG drawing container inside the popover */}
                  <div className="h-8 border-t border-sand/10 pt-2 flex items-center justify-center relative overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 120 20">
                      {/* Constellation line 1 */}
                      <motion.line 
                        x1="15" y1="12" x2="60" y2="4"
                        stroke="#87927A" strokeWidth="0.75" strokeDasharray="2 2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.0, delay: 0.5, ease: 'easeInOut' }}
                      />
                      {/* Constellation line 2 */}
                      <motion.line 
                        x1="60" y1="4" x2="105" y2="15"
                        stroke="#87927A" strokeWidth="0.75" strokeDasharray="2 2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.0, delay: 1.5, ease: 'easeInOut' }}
                      />
                      
                      {/* Star Node 1 */}
                      <motion.circle 
                        cx="15" cy="12" r="2.5" fill="#87927A"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
                      />
                      {/* Star Node 2 */}
                      <motion.circle 
                        cx="60" cy="4" r="2" fill="#5F6B54"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 100, delay: 1.2 }}
                      />
                      {/* Star Node 3 */}
                      <motion.circle 
                        cx="105" cy="15" r="2.5" fill="#87927A"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 100, delay: 2.2 }}
                      />
                    </svg>
                  </div>
                </div>

                {/* Subtle orbital ring surrounding the trigger dot itself */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 pointer-events-none z-10">
                  <div className="absolute inset-0 border border-sage/35 rounded-full animate-ping opacity-60"></div>
                </div>
              </>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
}
