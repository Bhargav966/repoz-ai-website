
import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-dark-blue pt-12 pb-6">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 bg-brand-purple rounded-md flex items-center justify-center">
                <span className="text-white font-bold">A</span>
              </div>
              <span className="text-lg font-semibold">AI Accelerate</span>
            </div>
            <p className="text-gray-800 mb-4">
              Expert AI agent consulting and implementation services to accelerate your digital transformation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-800 hover:text-primary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-gray-800 hover:text-primary transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-gray-800 hover:text-primary transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="text-gray-800 hover:text-primary transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#services" className="text-gray-800 hover:text-primary transition-colors">Agentforce Implementation Services</a></li>
              <li><a href="#services" className="text-gray-800 hover:text-primary transition-colors">Microsoft Azure AI Foundry</a></li>
              <li><a href="#services" className="text-gray-800 hover:text-primary transition-colors">Oracle AI Studio</a></li>
              <li><a href="#services" className="text-gray-800 hover:text-primary transition-colors">Google Vertex AI</a></li>
              <li><a href="#services" className="text-gray-800 hover:text-primary transition-colors">IBM Watson Studio</a></li>
              <li><a href="#services" className="text-gray-800 hover:text-primary transition-colors">AWS SageMaker</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-800 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-800 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-800 hover:text-primary transition-colors">Services</a></li>
              <li><a href="#industries" className="text-gray-800 hover:text-primary transition-colors">Industries</a></li>
              <li><a href="#why-us" className="text-gray-800 hover:text-primary transition-colors">Why Choose Us</a></li>
              <li><a href="#contact" className="text-gray-800 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-primary mt-1" />
                <span className="text-gray-800">contact@aiacceleratepro.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-primary mt-1" />
                <span className="text-gray-800">+1 (888) 555-1234</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-1" />
                <span className="text-gray-800">
                  123 AI Innovation Center<br />
                  San Francisco, CA 94105
                </span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-6">
          <div className="text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} AI Accelerate. All rights reserved.</p>
            <div className="flex justify-center gap-4 mt-2">
              <a href="#" className="hover:text-primary">Privacy Policy</a>
              <a href="#" className="hover:text-primary">Terms of Service</a>
              <a href="#" className="hover:text-primary">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
