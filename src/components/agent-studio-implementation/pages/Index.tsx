
import React from 'react';
// Update the import path below to match the actual location of Navbar.tsx or Navbar/index.tsx

import HeroSection from '..//components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import IndustriesSection from '../components/IndustriesSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/Footer';

const AgentStudioImplementationIndex = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header/>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <IndustriesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default AgentStudioImplementationIndex;
