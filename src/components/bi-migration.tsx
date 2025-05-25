
import { useEffect } from "react";
import NavBar from "@/components/bi-migration/NavBar";
import ProductsSection from "@/components/bi-migration/ProductsSection";
import Features from "@/components/bi-migration/Features";
import MigrationFlow from "@/components/bi-migration/MigrationFlow";
import Platforms from "@/components/bi-migration/Platforms";
import PricingSection from "@/components/bi-migration/PricingSection";
import CallToAction from "@/components/bi-migration/CallToAction";
import Footer from "@/components/bi-migration/Footer";
import MigrationProcess from "@/components/bi-migration/MigrationProcess";
import HeroSection from "@/components/bi-migration/HeroSection";
import VideoSection from "@/components/home/VideoSection";

const BiMigration = () => {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.getBoundingClientRect().top + window.scrollY - 80,
            behavior: 'smooth'
          });
        }
      });
    });
    
    return () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', function () {});
      });
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1">
        <HeroSection />
        <ProductsSection />
        <Features />
        <MigrationFlow />
        <Platforms />
        <VideoSection />
        <PricingSection />
        <CallToAction />
        <MigrationProcess />
      </main>
      <Footer />
    </div>
  );
};

export default BiMigration;
