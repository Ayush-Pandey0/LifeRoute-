import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, BarChart3, LineChart } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Capture your time',
      description:
        'Connect your existing calendar, dev logs, or active journals. LifeRoute automatically consolidates your inputs into clean blocks without manual timecard fatigue.',
      icon: Calendar,
    },
    {
      num: '02',
      title: 'Understand your patterns',
      description:
        'Visualize your habits across customizable buckets (Work, Learning, Health, Personal). See where your attention actually goes versus where you think it goes.',
      icon: BarChart3,
    },
    {
      num: '03',
      title: 'See your trajectory',
      description:
        'Project current inputs over months and years. Uncover whether your weekly inputs are compounding toward your actual long-term ambitions.',
      icon: LineChart,
    },
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="how-it-works" className="bg-ivory py-24 px-6 md:px-12 border-t border-sand">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest font-semibold text-stone block mb-2">
            The Methodology
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-normal tracking-tight text-obsidian">
            Three steps to alignment.
          </h2>
          <p className="text-stone text-xs md:text-sm mt-3 leading-relaxed">
            Time tracking is administrative. Time awareness is strategic. LifeRoute bridges the gap in three frictionless steps.
          </p>
        </div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-sand border-b border-sand/50"
        >
          {steps.map((step, index) => {
            const IconComponent = step.icon;

            return (
              <motion.div
                key={step.num}
                variants={cardVariants}
                className="p-8 md:p-12 flex flex-col justify-between group hover:bg-sand/10 hover:-translate-y-1 border-t md:border-t-0 border-sand/30 transition-all duration-300 cursor-default"
              >
                <div>
                  {/* Step Large Serif Number and Icon */}
                  <div className="flex justify-between items-center mb-8">
                    <span className="font-serif text-4xl text-stone group-hover:text-moss transition-colors duration-300">
                      {step.num}
                    </span>
                    <div className="h-10 w-10 border border-sand bg-sand/10 flex items-center justify-center text-stone group-hover:border-sage group-hover:text-moss transition-colors duration-300">
                      <IconComponent size={18} />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-lg font-normal text-obsidian mb-3 group-hover:text-moss transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-stone text-xs md:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Micro-interactive indicator */}
                <div className="mt-8 pt-4 border-t border-sand/30 flex items-center justify-start text-[10px] uppercase font-bold tracking-wider text-stone/70 group-hover:text-moss transition-colors duration-300">
                  <span>Methodology {step.num}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
