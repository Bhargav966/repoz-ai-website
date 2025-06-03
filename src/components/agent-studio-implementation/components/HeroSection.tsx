import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section
      id="home"
      className="pt-28 pb-20 md:pt-32 md:pb-24 bg-gradient-to-b from-repoz-light-blue to-white bg-cover bg-center min-h-screen flex items-center"
    >
      <div className="container">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-in">
            <span className="text-black  bg-clip-text">
              Accelerate <span className='text-blue-500'>AI Agent</span> adoption with expert guidance
            </span>
            
            
          </h1>

          <p
            className="text-lg md:text-xl text-gray-800 mb-8 animate-fade-in"
            style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
          >
            Consulting & Implementation Services across all leading AI studios
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in"
            style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
          >
            <Button size="lg" className="rounded-full w-full sm:w-auto px-8 bg-repoz-blue hover:bg-blue-700 text-white" asChild>
              <a href="#contact">
                Talk to an Expert <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="rounded-full w-full sm:w-auto px-8 border-repoz-blue text-repoz-blue hover:bg-repoz-blue hover:text-white"
              asChild
            >
              <a href="#services">Our Services</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
