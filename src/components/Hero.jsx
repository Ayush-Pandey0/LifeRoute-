import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Compass, Clock, CheckCircle } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Mock dashboard calendar grid data (Mon-Sun, 5 time blocks per day)
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  // Custom colors mapped for each activity type:
  // Work = bg-moss, Learning = bg-sage, Health = bg-stone, Personal = border border-sand
  const gridSchedule = [
    ['work', 'work', 'work', 'learning', 'personal'],     // Mon
    ['work', 'work', 'work', 'health', 'learning'],       // Tue
    ['work', 'work', 'learning', 'learning', 'personal'], // Wed
    ['work', 'work', 'work', 'health', 'personal'],       // Thu
    ['work', 'work', 'learning', 'health', 'learning'],   // Fri
    ['learning', 'learning', 'health', 'personal', 'personal'], // Sat
    ['learning', 'personal', 'personal', 'health', 'personal'], // Sun
  ];

  const getColorClass = (type) => {
    switch (type) {
      case 'work': return 'bg-moss text-ivory';
      case 'learning': return 'bg-sage text-ivory';
      case 'health': return 'bg-stone text-obsidian';
      default: return 'bg-sand/30 border border-sand/70 text-stone';
    }
  };

  // Text container stagger variants
  const textContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const textItem = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  // Grid blocks stagger variants
  const gridContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.02
      }
    }
  };

  const gridBlock = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 12 } }
  };

  return (
    <section id="overview" className="bg-ivory pt-16 pb-24 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Animated Text Wrapper */}
        <motion.div
          variants={textContainer}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center"
        >
          {/* Intro Tagline */}
          <motion.div
            variants={textItem}
            className="inline-flex items-center space-x-2 border border-sand px-3 py-1.5 mb-8 bg-sand/10"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sage animate-pulse"></span>
            <span className="text-xs uppercase tracking-widest font-semibold text-stone">
              Time-Awareness Engine
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={textItem}
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-normal leading-[1.1] tracking-tight max-w-4xl text-obsidian"
          >
            See where your <br className="hidden md:inline" />
            <span className="italic font-serif text-moss">time</span> is taking you.
          </motion.h1>

          {/* Supporting text */}
          <motion.p
            variants={textItem}
            className="mt-6 text-stone text-base md:text-lg lg:text-xl font-normal max-w-2xl leading-relaxed"
          >
            Your calendar tells you what you did. LifeRoute helps you understand what those choices are building toward.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={textItem}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md"
          >
            <button 
              onClick={() => scrollToSection('trajectory')}
              className="w-full sm:w-auto bg-obsidian text-ivory text-xs uppercase tracking-widest font-semibold px-8 py-4 hover:bg-moss transition-colors duration-300 border border-obsidian hover:border-moss flex items-center justify-center space-x-2 shadow-sm"
            >
              <span>Explore your trajectory</span>
              <ArrowRight size={14} />
            </button>
            
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 text-stone hover:text-obsidian text-xs uppercase tracking-widest font-semibold px-6 py-4 transition-colors duration-200"
            >
              <Play size={10} className="fill-current text-stone" />
              <span>See how it works</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Product Preview Mockup Container */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mt-20 w-full max-w-5xl border border-sand bg-ivory shadow-xl rounded-none overflow-hidden text-left"
        >
          {/* Dashboard Header */}
          <div className="border-b border-sand bg-sand/15 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="h-2.5 w-2.5 rounded-full bg-sage"></div>
              <div className="h-2.5 w-2.5 rounded-full bg-stone"></div>
              <div className="h-2.5 w-2.5 rounded-full bg-sand"></div>
              <span className="text-xs font-semibold text-stone uppercase tracking-wider pl-2 border-l border-sand">
                LifeRoute Dashboard
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-xs text-stone font-medium bg-sand/20 border border-sand px-3 py-1">
                Aug 11 — Aug 17 (This Week)
              </span>
              <div className="h-8 w-8 rounded-full border border-sand bg-sand/10 flex items-center justify-center">
                <span className="text-[10px] font-bold text-moss">LR</span>
              </div>
            </div>
          </div>

          {/* Dashboard Body Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-sand">
            
            {/* Sidebar / Left Column: Metrics Overview */}
            <div className="lg:col-span-4 p-6 flex flex-col space-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone mb-4">
                  Weekly Time Allocation
                </h3>
                <div className="space-y-4">
                  
                  {/* Work Metric */}
                  <div className="group">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-sm font-semibold text-obsidian">Work</span>
                      <span className="text-xs font-mono font-bold text-moss">42h <span className="text-[10px] text-stone">/ 52%</span></span>
                    </div>
                    <div className="w-full bg-sand/20 h-2">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '52%' }}
                        transition={{ duration: 0.9, delay: 0.9, ease: 'easeOut' }}
                        className="bg-moss h-full"
                      ></motion.div>
                    </div>
                  </div>

                  {/* Learning Metric */}
                  <div>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-sm font-semibold text-obsidian">Learning</span>
                      <span className="text-xs font-mono font-bold text-sage">18h <span className="text-[10px] text-stone">/ 22%</span></span>
                    </div>
                    <div className="w-full bg-sand/20 h-2">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '22%' }}
                        transition={{ duration: 0.9, delay: 1.0, ease: 'easeOut' }}
                        className="bg-sage h-full"
                      ></motion.div>
                    </div>
                  </div>

                  {/* Health Metric */}
                  <div>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-sm font-semibold text-obsidian">Health</span>
                      <span className="text-xs font-mono font-bold text-stone">12h <span className="text-[10px] text-stone">/ 15%</span></span>
                    </div>
                    <div className="w-full bg-sand/20 h-2">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '15%' }}
                        transition={{ duration: 0.9, delay: 1.1, ease: 'easeOut' }}
                        className="bg-stone h-full"
                      ></motion.div>
                    </div>
                  </div>

                  {/* Personal Metric */}
                  <div>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-sm font-semibold text-obsidian">Personal</span>
                      <span className="text-xs font-mono font-bold text-stone">8h <span className="text-[10px] text-stone">/ 11%</span></span>
                    </div>
                    <div className="w-full bg-sand/20 h-2">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '11%' }}
                        transition={{ duration: 0.9, delay: 1.2, ease: 'easeOut' }}
                        className="border-r border-sand/80 bg-sand/30 h-full"
                      ></motion.div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Trajectory projection indicator widget */}
              <div className="mt-auto border-t border-sand pt-6">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                  className="bg-sand/10 border border-sand p-4"
                >
                  <div className="flex items-start space-x-3">
                    <Compass size={16} className="text-sage mt-0.5 shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-stone block mb-1">
                        Trajectory Projection
                      </span>
                      <p className="text-xs text-obsidian leading-relaxed">
                        At your current 18h/wk learning pace, your skill accumulation is tracking <span className="font-semibold text-moss">12% ahead</span> of standard developer milestone schedules.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right Column: Weekly Schedule Timeline */}
            <div className="lg:col-span-8 p-6 flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone">
                  Pattern Timeline (Chronological blocks)
                </h3>
                <div className="flex space-x-4 text-[10px] font-bold text-stone">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-moss"></div>
                    <span>Work</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-sage"></div>
                    <span>Learning</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-stone"></div>
                    <span>Health</span>
                  </div>
                </div>
              </div>

              {/* Timeline Matrix (Staggered Grid Load) */}
              <motion.div 
                variants={gridContainer}
                initial="hidden"
                animate="show"
                className="grid grid-cols-7 gap-2 md:gap-3 flex-grow"
              >
                {days.map((day, idx) => (
                  <div key={day} className="flex flex-col space-y-2 items-center">
                    <span className="text-xs font-medium text-stone mb-1">{day}</span>
                    {gridSchedule[idx].map((activity, slotIdx) => (
                      <motion.div
                        key={slotIdx}
                        variants={gridBlock}
                        className={`w-full aspect-[4/3] sm:aspect-square flex items-center justify-center text-[9px] font-semibold transition-transform duration-200 hover:scale-110 cursor-pointer ${getColorClass(activity)}`}
                        title={`${day} - Block ${slotIdx + 1}: ${activity}`}
                      >
                        <span className="hidden sm:inline opacity-30 select-none text-[8px]">
                          {activity[0].toUpperCase()}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </motion.div>

              <div className="mt-6 flex items-center justify-between border-t border-sand pt-4 text-xs text-stone">
                <div className="flex items-center space-x-2">
                  <Clock size={12} />
                  <span>Tracked via automated integration</span>
                </div>
                <div className="flex items-center space-x-1 text-moss">
                  <CheckCircle size={12} />
                  <span className="font-semibold">Synced today 08:30</span>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
