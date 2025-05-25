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
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-migrator-gray flex items-center justify-center text-migrator-darkGray hover:bg-migrator-blue hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-migrator-gray flex items-center justify-center text-migrator-darkGray hover:bg-migrator-blue hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-migrator-gray flex items-center justify-center text-migrator-darkGray hover:bg-migrator-blue hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-migrator-gray flex items-center justify-center text-migrator-darkGray hover:bg-migrator-blue hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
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
              <li><a href="#" className="text-muted-foreground hover:text-migrator-blue transition-colors">Documentation</a></li>
              <li><a href="/blog" className="text-muted-foreground hover:text-migrator-blue transition-colors">Blog</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-migrator-blue transition-colors">Tutorials</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-migrator-blue transition-colors">Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-migrator-darkGray mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-migrator-blue transition-colors">About Us</a></li>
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

          <div className="flex gap-6">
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