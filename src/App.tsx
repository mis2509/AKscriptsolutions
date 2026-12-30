import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ClientsSection } from './components/ClientsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ScrollProgressBar } from './components/KineticText';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { TermsSection } from './components/TermsSection';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  const scrollToContact = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToContact();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <ScrollProgressBar />
        <Header onRequestQuote={scrollToContact} />
        <main className="flex-1">
          <HeroSection onRequestQuote={scrollToContact} />
          <ServicesSection onSelectService={handleSelectService} />
          <ClientsSection />
          <ProcessSection />
          <TermsSection />
          <ContactSection preselectedService={selectedService} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
