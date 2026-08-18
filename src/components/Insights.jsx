import React from 'react';
import { motion } from 'framer-motion';
import { Flame, TrendingUp, Heart, Sparkles } from 'lucide-react';

export default function Insights() {
  const mockInsights = [
    {
      id: 'insight-1',
      badge: 'Primary Focus',
      icon: Flame,
      iconColor: 'text-sage bg-sage/10',
      title: 'Most of your focused time is going toward learning.',
      metricLabel: 'Distribution Rank',
      metricVal: '#1 Category',
      details: 'Your learning allocation represents 22% of your overall active hours, followed by health at 15%. This signals a strong skill acquisition trajectory.',
      source: 'Calculated from linked development commits & reading app logs',
    },
    {
      id: 'insight-2',
      badge: 'Velocity Trend',
      icon: TrendingUp,
      iconColor: 'text-moss bg-moss/10',
      title: 'Your weekly learning time increased compared with your previous period.',
      metricLabel: 'Week-over-Week Change',
      metricVal: '+3.5h (+24%)',
      details: 'You invested 18.0 hours this week compared to 14.5 hours last week. Consistent increases of this scale accelerate skill milestones by weeks.',
      source: 'Calculated from calendar events and workspace tracking integration',
    },
    {
      id: 'insight-3',
      badge: 'Wellness Balance',
      icon: Heart,
      iconColor: 'text-stone bg-sand/30',
      title: 'Your physical health allocation matches your target of 12 hours.',
      metricLabel: 'Weekly Target Status',
      metricVal: '100% Met',
      details: 'You hit your 12-hour health allocation target through regular workouts and wind-down periods. Physical stamina sustains cognitive performance.',
      source: 'Calculated from fitness log integration & morning habits sync',
    },
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="insights" className="bg-ivory py-24 px-6 md:px-12 border-t border-sand">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl text-left">
            <div className="inline-flex items-center space-x-1.5 border border-sand bg-sand/10 px-2.5 py-1 mb-3">
              <Sparkles size={12} className="text-moss" />
              <span className="text-[10px] uppercase tracking-widest font-semibold text-stone">
                Interactive Preview
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-normal tracking-tight text-obsidian">
              Automated focus insights.
            </h2>
            <p className="text-stone text-xs md:text-sm mt-3 leading-relaxed">
              Below are examples of how the LifeRoute analysis engine highlights patterns, callouts, and recommendations based on tracked schedule inputs.
            </p>
          </div>
          
          <div className="border border-sand p-3.5 bg-sand/10 text-stone text-[11px] font-normal leading-relaxed max-w-sm text-left">
            <span className="font-bold text-obsidian block mb-0.5">Disclaimer</span>
            These modules demonstrate simulated analytical reports using a mock profile. No actual user accounts or real-time metrics are active.
          </div>
        </div>

        {/* Insights Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {mockInsights.map((insight) => {
            const IconComp = insight.icon;

            return (
              <motion.div 
                key={insight.id}
                variants={cardVariants}
                className="bg-sand/10 border border-sand/70 p-6 flex flex-col justify-between hover:bg-sand/15 hover:border-sage hover:-translate-y-1 transition-all duration-300 group cursor-default"
              >
                <div>
                  {/* Badge & Icon */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-stone border-b border-sand pb-1">
                      {insight.badge}
                    </span>
                    <div className={`p-2 rounded-none border border-sand/30 group-hover:border-sage/40 transition-colors duration-300 ${insight.iconColor}`}>
                      <IconComp size={16} />
                    </div>
                  </div>

                  {/* Headline & Body */}
                  <h3 className="font-serif text-base md:text-lg font-normal text-obsidian mb-4 leading-snug group-hover:text-moss transition-colors duration-200">
                    "{insight.title}"
                  </h3>
                  <p className="text-stone text-xs md:text-sm leading-relaxed mb-6">
                    {insight.details}
                  </p>
                </div>

                {/* Analytical breakdown footer */}
                <div className="border-t border-sand/45 pt-4 mt-6">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-[10px] font-bold text-stone uppercase tracking-wide">
                      {insight.metricLabel}
                    </span>
                    <span className="text-xs font-mono font-bold text-moss">
                      {insight.metricVal}
                    </span>
                  </div>
                  <span className="text-[9px] text-stone/85 block leading-normal italic">
                    * {insight.source}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
