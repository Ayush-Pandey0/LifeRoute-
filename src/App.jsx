import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trajectory from './components/Trajectory';
import HowItWorks from './components/HowItWorks';
import Insights from './components/Insights';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-ivory text-obsidian select-none selection:bg-sage/30">
      {/* Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section & Product Preview */}
        <Hero />

        {/* Trajectory Section (Main Path Feature) */}
        <Trajectory />

        {/* How It Works Section (01 Capture, 02 Understand, 03 See trajectory) */}
        <HowItWorks />

        {/* Focus Insights Section */}
        <Insights />

        {/* Final call to action banner */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
