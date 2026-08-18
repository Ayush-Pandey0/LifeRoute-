import React from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';

export default function FinalCTA() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="cta" className="bg-obsidian text-ivory py-24 px-6 md:px-12 border-t border-sand/10 relative overflow-hidden">
      {/* Decorative accent geometry */}
      <div className="absolute right-0 top-0 opacity-5 pointer-events-none">
        <Compass size={400} className="translate-x-32 -translate-y-32 text-ivory" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
        {/* Subtle pre-header */}
        <span className="text-xs uppercase tracking-widest font-semibold text-stone mb-4">
          Get Started
        </span>

        {/* Headline */}
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-normal tracking-tight text-ivory max-w-2xl leading-tight">
          Small choices <br className="inline sm:hidden" />
          <span className="italic text-sage">compound</span>.
        </h2>

        {/* Supporting text */}
        <p className="text-stone text-sm md:text-base mt-6 max-w-md leading-relaxed">
          Start seeing the bigger picture behind your everyday time. LifeRoute tracks the inputs so you can align the outputs.
        </p>

        {/* Primary CTA button */}
        <div className="mt-10 w-full max-w-xs">
          <button
            onClick={() => scrollToSection('trajectory')}
            className="w-full bg-sage text-ivory text-xs uppercase tracking-widest font-semibold px-8 py-4 hover:bg-moss transition-colors duration-300 border border-sage hover:border-moss flex items-center justify-center space-x-2"
          >
            <span>Explore your trajectory</span>
            <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Product mock note */}
        <span className="text-[10px] text-stone/60 mt-6 select-none">
          * Landing page interactive demo — no install required.
        </span>
      </div>
    </section>
  );
}
