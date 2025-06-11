
import { Link } from "react-router-dom";
import { Calendar, ChevronDown, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { productsMenu, servicesMenu, industriesMenu, careersMenu } from "./navigationData";

interface MobileMenuProps {
  isMobileMenuOpen: boolean;
  activeDropdown: string | null;
  setActiveDropdown: (dropdown: string | null) => void;
  setIsMeetingFormOpen: (isOpen: boolean) => void;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}

const MobileMenu = ({
  isMobileMenuOpen,
  activeDropdown,
  setActiveDropdown,
  setIsMeetingFormOpen,
  setIsMobileMenuOpen
}: MobileMenuProps) => {
  const toggleDropdown = (title: string) => {
    setActiveDropdown(activeDropdown === title ? null : title);
  };

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
        >
          <div className="main-container py-4">
            <div className="space-y-4">
              {/* Products */}
              <div>
                <button
                  className="flex items-center justify-between w-full py-2 text-left font-medium"
                  onClick={() => toggleDropdown("MobileProducts")}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      activeDropdown === "MobileProducts" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {activeDropdown === "MobileProducts" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="pl-4 pt-2 pb-2 space-y-4"
                    >
                      {productsMenu.map((item) => (
                        <div key={item.title} className="space-y-2">
                          <Link
                            to={item.href}
                            className="block font-medium text-repoz-soft-black"
                          >
                            {item.title}
                          </Link>
                          {item.children && (
                            <div className="pl-4 space-y-1">
                              {item.children.map((child) => (
                                <Link
                                  key={child.title}
                                  to={child.href}
                                  className="block py-1 text-sm text-gray-600"
                                >
                                  {child.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Services */}
              <div>
                <button
                  className="flex items-center justify-between w-full py-2 text-left font-medium"
                  onClick={() => toggleDropdown("MobileServices")}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      activeDropdown === "MobileServices" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {activeDropdown === "MobileServices" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="pl-4 pt-2 pb-2 space-y-4"
                    >
                      {servicesMenu.map((item) => (
                        <div key={item.title} className="space-y-2">
                          <Link
                            to={item.href}
                            className="block font-medium text-repoz-soft-black"
                          >
                            {item.title}
                          </Link>
                          {item.children && (
                            <div className="pl-4 space-y-1">
                              {item.children.map((child) => (
                                <Link
                                  key={child.title}
                                  to={child.href}
                                  className="block py-1 text-sm text-gray-600"
                                >
                                  {child.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Industries */}
              <div>
                <button
                  className="flex items-center justify-between w-full py-2 text-left font-medium"
                  onClick={() => toggleDropdown("MobileIndustries")}
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      activeDropdown === "MobileIndustries" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {activeDropdown === "MobileIndustries" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="pl-4 pt-2 pb-2 space-y-2"
                    >
                      {industriesMenu.map((item) => (
                        <Link
                          key={item.title}
                          to={item.href}
                          className="block py-1 text-gray-600"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              
              {/* Mobile Menu Links */}{/* Company Dropdown */}
                      <div>
                        <button
                          className="flex items-center justify-between w-full py-2 text-left font-medium"
                          onClick={() => toggleDropdown("MobileCompany")}
                        >
                          <span>Company</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              activeDropdown === "MobileCompany" ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === "MobileCompany" && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="pl-4 pt-2 pb-2 space-y-2"
                            >
                              <Link
                                to="/demos"
                                className="block py-1 text-gray-600"
                              >
                                Demo
                              </Link>
                              <Link
                                to="/showcase"
                                className="block py-1 text-gray-600"
                              >
                                Showcase
                              </Link>
                              <Link
                                to="/blog"
                                className="block py-1 text-gray-600"
                              >
                                Blog
                              </Link>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/*Career Link */}
                      <div>
                        <button
                          className="flex items-center justify-between w-full py-2 text-left font-medium"
                          onClick={() => toggleDropdown("MobileCareers")}
                        >
                          <span>Careers</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              activeDropdown === "MobileCareers" ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === "MobileCareers" && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="pl-4 pt-2 pb-2 space-y-4"
                            >
                              {careersMenu.map((item) => (
                                <div key={item.title} className="space-y-2">
                                  <Link
                                    to={item.href}
                                    className="block font-medium text-repoz-soft-black"
                                  >
                                    {item.title}
                                  </Link>
                                  {item.children && (
                                    <div className="pl-4 space-y-1">
                                      {item.children.map((child) => (
                                        <Link
                                          key={child.title}
                                          to={child.href}
                                          className="block py-1 text-sm text-gray-600"
                                        >
                                          {child.title}
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      {/* Contact Link */}
                      <div>
                        <Link 
                        
                        to="/Contact"
                        >
                        Contact</Link>
                      </div>

              {/* CTA Button */}
              <Button 
                onClick={() => {
                  setIsMeetingFormOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-repoz-blue hover:bg-repoz-dark-blue transition-colors"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Schedule Meeting
              </Button>

              <Button className="w-full bg-repoz-blue hover:bg-repoz-dark-blue transition-colors">
                <Link
              to="/try-for-free"
              
              >Try For Free</Link>
              <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
