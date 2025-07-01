
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Linkedin, Instagram} from "lucide-react";
import { useState } from "react";
import MeetingForm from "../common/MeetingForm";
import ContactFormModal from "../common/ContactForm";

const Footer = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen]=useState(false);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-repoz-off-white pt-[3%] pb-8">
      <div className="main-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="font-bold text-2xl text-repoz-soft-black mb-4">
              REPOZ<span className="text-repoz-blue">.AI</span>
            </div>
            <p className="text-gray-600 text-sm max-w-xs">
              Empowering businesses with intelligent AI solutions for data analytics, 
              business intelligence, and digital transformation.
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

          {/* Products */}
          <div>
            <h3 className="font-medium text-lg mb-4">Products</h3>
            <ul className="space-y-4">
              <li>
                <Link target="_blank" to="/bi-migration" className="text-gray-600 hover:text-repoz-blue transition-colors">
                  BI Migration
                </Link>
              </li>
              <li>
                <Link  to="/products/ai-agents" className="text-gray-600 hover:text-repoz-blue transition-colors">
                  AI Agents
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-medium text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              
              <li>
                <Link  to="/products/agent-studio-implementation" className="text-gray-600 hover:text-repoz-blue transition-colors">
                  Microsoft Copilot Studio
                </Link>
              </li>
              
              <li>
                <Link  to="/products/agent-studio-implementation" className="text-gray-600 hover:text-repoz-blue transition-colors">
                  Agentforce Implementation Services
                </Link>
              </li>
              <li>
                <Link to="/services/agentic-analytics" className="text-gray-600 hover:text-repoz-blue transition-colors">
                  Agentic Analytics
                </Link>
              </li>
              <li>
                <Link to="/services/tableau" className="text-gray-600 hover:text-repoz-blue transition-colors">
                  Tableau
                </Link>
              </li>
              <li>
                <Link  to="/services/power-bi" className="text-gray-600 hover:text-repoz-blue transition-colors">
                  Power BI
                </Link>
              </li>
              <li>
                <Link  to="/services/salesforce" className="text-gray-600 hover:text-repoz-blue transition-colors">
                  Salesforce Consulting
                </Link>
              </li>
              <li>
                <Link  to="/services/snowflake" className="text-gray-600 hover:text-repoz-blue transition-colors">
                  Snowflake
                </Link>
              </li>
              <li>
                <Link  to="/services/ai-consulting" className="text-gray-600 hover:text-repoz-blue transition-colors">
                  AI Consulting
                </Link>
              </li>
              
            </ul>
          </div>

          <div>
            <ul className="list-none pl-0 space-y-2">
            <li>
              <Link  to="/blog" className="text-gray-600 hover:text-repoz-blue transition-colors">Blog</Link>
            </li>
            <li>
              <Link  className="text-gray-600 hover:text-repoz-blue transition-colors" to="/Contact">Contact</Link>
            </li>
            <li>
              <Link  className="text-gray-600 hover:text-repoz-blue transition-colors" to="https://recruito-a7da453324b2.herokuapp.com/dashboard">Careers</Link>
            </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-medium text-lg mb-4">Contact Us</h3>
            <p className="text-gray-600 mb-4">
              Ready to transform your business with AI?
            </p>
            <Button
              className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
          rounded-full px-6 py-3" 
            >
              <Link to="/contact">Schedule a Meeting</Link>
            </Button>
          </div>
        </div>

        {/* Bottom Links */}
        <div className=" pt-8 border-t border-gray-200">
          <div className="text-sm text-gray-500 mb-4 md:mb-0">
            © {currentYear} REPOZ.AI. All rights reserved.
          </div>
          <div className="flex mt-2">
            <h1 className="mt-0.5">Disclaimer :</h1>
            <span className="text-sm text-gray-500 ml-1 mt-1 w-[90%]">
              REPOZ.AI is an independent platform and is not affiliated with, endorsed, sponsored, or partnered with Salesforce or any other third-party companies referenced on this site. All trademarks, logos and brand names are the property of their respective owners. References to Salesforce or its products are for informational purposes only and do not imply any association or endorsement.
            </span>
          </div>
          
        </div>
      </div>

      {/* Meeting Form Modal */}
      <MeetingForm isOpen={isMeetingFormOpen} onClose={() => setIsMeetingFormOpen(false)} />
      
    </footer>
  );
};

export default Footer;
