import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import StatsBar from '../components/StatsBar';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import UseCases from '../components/UseCases';
import Footer from '../components/Footer';

export default function LandingPage({ onOpenAuth, onOpenDemo }) {
  return (
    <div className="landing-page">
      <Navbar onOpenAuth={onOpenAuth} />
      <main>
        <Hero 
          onOpenAuth={onOpenAuth} 
          onOpenDemo={onOpenDemo} 
        />
        <StatsBar />
        <Features />
        <HowItWorks />
        <UseCases />
      </main>
      <Footer 
        onOpenAuth={onOpenAuth} 
        onOpenDemo={onOpenDemo} 
      />
    </div>
  );
}
