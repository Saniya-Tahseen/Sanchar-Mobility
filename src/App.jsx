import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Fleet from './components/Fleet';
import WhyUs from './components/WhyUs';
import Steps from './components/Steps';
import Advantage from './components/Advantage';
import Services from './components/Services';
import ChargingPlatform from './components/ChargingPlatform';
import ImpactCalculator from './components/ImpactCalculator';
import Cities from './components/Cities';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [selectedModel, setSelectedModel] = useState('green');

  const handleSelectModel = (model) => {
    setSelectedModel(model);
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (target, sectionId = null) => {
    const id = sectionId || target;
    if (id === 'home' || id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="site-shell">
      <Header onNavigate={handleNavigate} />
      <main id="top">
        <Hero />
        <Marquee />
        <Fleet onSelectModel={handleSelectModel} />
        <WhyUs />
        <Steps />
        <Advantage />
        <Services onNavigate={handleNavigate} />
        <ChargingPlatform />
        <ImpactCalculator />
        <Cities />
        <Contact />
      </main>
      <Footer onNavigate={handleNavigate} />
      <FloatingActions />
    </div>
  );
}
