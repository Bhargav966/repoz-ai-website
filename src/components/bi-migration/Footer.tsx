import { Linkedin, Twitter } from "lucide-react";

// Footer.js
const Footer = () => {
  return (
    <footer className="py-12 bg-white relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-migrator-blue/20 to-transparent" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-migrator-blue to-migrator-lightBlue p-0.5 shadow-sm overflow-hidden">
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-migrator-blue">
                    <path d="m12 19-7-6 7-6" />
                    <path d="m19 19-7-6 7-6" />
                  </svg>
                </div>
              </div>
              <span className="font-display text-lg font-bold text-migrator-darkGray">Migrator</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Migrator helps you seamlessly transfer your business intelligence assets between platforms, preserving your analytics investment.
            </p>
            <div className="flex space-x-4 pt-2">
              <a 
                href="https://www.linkedin.com/company/repoz-ai/" 
                target="_blank"
                className="w-8 h-8 rounded-full bg-migrator-gray flex items-center justify-center text-migrator-darkGray hover:bg-migrator-blue hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 rounded-full bg-migrator-gray flex items-center justify-center text-migrator-darkGray hover:bg-migrator-blue hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://medium.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-migrator-gray flex items-center justify-center text-migrator-darkGray hover:bg-migrator-blue hover:text-white transition-colors"
                aria-label="Medium"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 40 40"
                  aria-hidden="true"
                >
                  <g>
                    <ellipse cx="11" cy="20" rx="8" ry="8"></ellipse>
                    <ellipse cx="27" cy="20" rx="4" ry="8"></ellipse>
                    <ellipse cx="35" cy="20" rx="1.5" ry="8"></ellipse>
                  </g>
                </svg>
              </a>
              
              
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-migrator-darkGray mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-muted-foreground hover:text-migrator-blue transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="text-muted-foreground hover:text-migrator-blue transition-colors">How It Works</a></li>
              <li><a href="#platforms" className="text-muted-foreground hover:text-migrator-blue transition-colors">Platforms</a></li>
              <li><a href="#pricing" className="text-muted-foreground hover:text-migrator-blue transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-migrator-darkGray mb-4">Resources</h4>
            <ul className="space-y-2">
              
              <li><a href="/blog" className="text-muted-foreground hover:text-migrator-blue transition-colors">Blog</a></li>
              
              <li><a href="/contact" className="text-muted-foreground hover:text-migrator-blue transition-colors">Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-migrator-darkGray mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="/contact" className="text-muted-foreground hover:text-migrator-blue transition-colors">About Us</a></li>
              <li><a href="https://recruito-a7da453324b2.herokuapp.com/dashboard" className="text-muted-foreground hover:text-migrator-blue transition-colors">Careers</a></li>
              <li><a href="/contact" className="text-muted-foreground hover:text-migrator-blue transition-colors">Contact</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-migrator-blue transition-colors">Legal</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">
            © {new Date().getFullYear()} Migrator. All rights reserved.
          </p>

          <div className="flex gap-6 mr-[5%]">
            <a href="#" className="text-sm text-muted-foreground hover:text-migrator-blue transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-migrator-blue transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-migrator-blue transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;