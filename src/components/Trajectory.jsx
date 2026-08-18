import React from 'react';
import { motion } from 'framer-motion';
import { Clock, BookOpen, Cpu, Target, Compass } from 'lucide-react';

export default function Trajectory() {
  const steps = [
    {
      label: 'Today',
      title: 'Current Allocation',
      description: 'Your baseline time inputs tracked over a 7-day period.',
      metric: '18h/wk Learning, 42h/wk Work',
      icon: Clock,
      color: 'bg-stone text-obsidian',
      lineColor: 'border-stone',
    },
    {
      label: 'Learning',
      title: 'Knowledge Capital',
      description: 'Everyday study hours compounding into focused knowledge blocks.',
      metric: '936h accumulated annually',
      icon: BookOpen,
      color: 'bg-sage text-ivory',
      lineColor: 'border-sage',
    },
    {
      label: 'Skills',
      title: 'Capability Milestones',
      description: 'Knowledge hardening into demonstrable design & engineering capabilities.',
      metric: 'L2 System Architect proficiency',
      icon: Cpu,
      color: 'bg-moss text-ivory',
      lineColor: 'border-moss',
    },
    {
      label: 'Career',
      title: 'Long-term Outcome',
      description: 'Your compound effort manifesting as career transition or major milestone completion.',
      metric: 'Lead Engineer path achieved 3 months early',
      icon: Target,
      color: 'bg-obsidian text-ivory',
      lineColor: 'border-obsidian',
    },
  ];

  // Motion variants for container
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  // Node (circle) variant
  const nodeVariants = {
    hidden: { scale: 0, opacity: 0 },
    show: { 
      scale: 1, 
      opacity: 1, 
      transition: { type: 'spring', stiffness: 120, damping: 10 } 
    }
  };

  // Card slide-in from left variant
  const cardLeftVariants = {
    hidden: { opacity: 0, x: -50 },
    show: { 
      opacity: 1, 
      x: 0, 
      transition: { type: 'spring', stiffness: 70, damping: 12 } 
    }
  };

  // Card slide-in from right variant
  const cardRightVariants = {
    hidden: { opacity: 0, x: 50 },
    show: { 
      opacity: 1, 
      x: 0, 
      transition: { type: 'spring', stiffness: 70, damping: 12 } 
    }
  };

  return (
    <section id="trajectory" className="bg-ivory py-24 px-6 md:px-12 border-t border-sand">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center md:text-left max-w-2xl mb-20">
          <span className="text-xs uppercase tracking-widest font-semibold text-stone block mb-2">
            The Compound Effect
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-obsidian">
            Understand where your <br className="hidden sm:inline" />
            habits are building.
          </h2>
          <p className="text-stone text-sm md:text-base mt-4 leading-relaxed">
            A trajectory is not a guarantee—it is a projection of momentum. LifeRoute maps your current calendar directly to longer-term proficiency and career achievements.
          </p>
        </div>

        {/* Vertical Trajectory Map */}
        <div className="relative pl-8 md:pl-0">
          
          {/* Central spine line that grows on scroll reveal */}
          <motion.div 
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="absolute left-[28px] md:left-1/2 top-6 bottom-6 w-[1px] border-l border-dashed border-sand -translate-x-1/2 origin-top"
          ></motion.div>

          {/* Steps Map */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-16"
          >
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={step.label}
                  className={`flex flex-col md:flex-row relative items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Icon Indicator (timeline node) */}
                  <motion.div 
                    variants={nodeVariants}
                    className="absolute left-[-28px] md:left-1/2 top-1.5 md:top-auto -translate-x-1/2 z-10"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 border-ivory shadow-sm ${step.color}`}>
                      <IconComponent size={14} />
                    </div>
                  </motion.div>

                  {/* Left/Right Card Layout with directional slide */}
                  <motion.div 
                    variants={isEven ? cardLeftVariants : cardRightVariants}
                    className={`w-full md:w-1/2 ${
                      isEven ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'
                    }`}
                  >
                    <div className="bg-sand/10 border border-sand/65 p-6 hover:border-stone hover:bg-sand/15 transition-all duration-300 group cursor-default">
                      
                      {/* Step Indicator Label */}
                      <div className={`inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 mb-4 rounded-none ${
                        index === 0 ? 'bg-sand text-stone' : 'bg-sage/10 text-moss'
                      }`}>
                        Step {index + 1} — {step.label}
                      </div>

                      {/* Title & Description */}
                      <h3 className="font-serif text-lg font-normal text-obsidian mb-2 group-hover:text-moss transition-colors duration-200">
                        {step.title}
                      </h3>
                      <p className="text-stone text-xs md:text-sm leading-relaxed mb-4">
                        {step.description}
                      </p>

                      {/* Visual Metric Pill */}
                      <div className={`border-t border-sand/40 pt-3 mt-3 flex items-center justify-start ${isEven ? 'md:justify-start' : 'md:justify-end'} gap-2 text-xs font-semibold text-moss`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${index === 0 ? 'bg-stone' : 'bg-sage'}`}></span>
                        <span className="font-mono text-obsidian tracking-wide">{step.metric}</span>
                      </div>

                    </div>
                  </motion.div>

                  {/* Empty Spacer Column for Desktop Grid Alignment */}
                  <div className="hidden md:block w-1/2"></div>
                </div>
              );
            })}
          </motion.div>

        </div>

        {/* Future Projection Summary Callout */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mt-20 bg-obsidian text-ivory p-8 border border-obsidian relative overflow-hidden"
        >
          <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none">
            <Compass size={240} className="translate-x-24 translate-y-24 text-ivory animate-[spin_40s_linear_infinite]" />
          </div>
          <div className="relative z-10 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone block mb-2">
              System Insight
            </span>
            <p className="font-serif text-lg md:text-xl font-normal leading-relaxed text-sand">
              "The distance between who you are and who you want to be is only governed by what you prioritize today. Small inputs, calculated over time, yield predictable outcomes."
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
