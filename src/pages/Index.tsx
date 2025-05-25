
import React, { useState } from 'react';
import PageTransition from '@/components/transitions/PageTransition';
import Header from '@/components/layout/header'; // Note the lowercase 'header'
import Hero from '@/components/home/Hero';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import Services from '@/components/home/Services';
import VideoSection from '@/components/home/VideoSection';
import FAQSection from '@/components/home/FAQSection';
import ChatSection from '@/components/home/ChatSection';
import Footer from '@/components/layout/Footer';
import MeetingForm from '@/components/common/MeetingForm';

const Index = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);
  
  return (
    <PageTransition location="/">
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Hero onMeetingRequest={() => setIsMeetingFormOpen(true)} />
          <FeaturedProducts />
          <Services />
          <VideoSection />
          
          <FAQSection />
        </main>
        <Footer />
        <MeetingForm isOpen={isMeetingFormOpen} onClose={() => setIsMeetingFormOpen(false)} />
      </div>
    </PageTransition>
  );
};

export default Index;
