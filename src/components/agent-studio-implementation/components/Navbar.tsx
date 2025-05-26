
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="py-4 w-full fixed top-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
      <div className="container flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-brand-purple rounded-md flex items-center justify-center">
              <span className="text-white font-bold">A</span>
            </div>
            <span className="text-lg font-semibold hidden sm:block">AI Accelerate</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#home" className="text-sm font-medium hover:text-primary transition-colors">HOME</a>
          <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">ABOUT US</a>
          <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">SERVICES</a>
          <a href="#industries" className="text-sm font-medium hover:text-primary transition-colors">INDUSTRIES</a>
          <a href="#why-us" className="text-sm font-medium hover:text-primary transition-colors">WHY US</a>
          <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">CONTACT US</a>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="default" size="sm" asChild>
            <a href="#contact">Talk to an Expert</a>
          </Button>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden absolute w-full bg-background border-b border-border py-4 animate-fade-in">
          <div className="container flex flex-col space-y-4">
            <a href="#home" className="text-sm font-medium hover:text-primary px-4 py-2 rounded-md hover:bg-secondary/50 transition-colors" onClick={() => setIsOpen(false)}>HOME</a>
            <a href="#about" className="text-sm font-medium hover:text-primary px-4 py-2 rounded-md hover:bg-secondary/50 transition-colors" onClick={() => setIsOpen(false)}>ABOUT US</a>
            <a href="#services" className="text-sm font-medium hover:text-primary px-4 py-2 rounded-md hover:bg-secondary/50 transition-colors" onClick={() => setIsOpen(false)}>SERVICES</a>
            <a href="#industries" className="text-sm font-medium hover:text-primary px-4 py-2 rounded-md hover:bg-secondary/50 transition-colors" onClick={() => setIsOpen(false)}>INDUSTRIES</a>
            <a href="#why-us" className="text-sm font-medium hover:text-primary px-4 py-2 rounded-md hover:bg-secondary/50 transition-colors" onClick={() => setIsOpen(false)}>WHY US</a>
            <a href="#contact" className="text-sm font-medium hover:text-primary px-4 py-2 rounded-md hover:bg-secondary/50 transition-colors" onClick={() => setIsOpen(false)}>CONTACT US</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
