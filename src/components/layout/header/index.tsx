
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import MeetingForm from "@/components/common/MeetingForm";
import MobileMenu from "./MobileMenu";
import DesktopNavigation from "./DesktopNavigation";
import Logo from "./Logo";
import HeaderCTA from "./HeaderCTA";

const LayoutHeader = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu when route changes
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const handleMouseEnter = (title: string) => {
    if (!isMobileMenuOpen) {
      setActiveDropdown(title);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobileMenuOpen) {
      setActiveDropdown(null);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-soft py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="main-container">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Logo />

            {/* Desktop Navigation */}
            <DesktopNavigation 
              activeDropdown={activeDropdown}
              handleMouseEnter={handleMouseEnter}
              handleMouseLeave={handleMouseLeave}
            />

            {/* CTA Buttons */}
            <HeaderCTA 
              isMobileMenuOpen={isMobileMenuOpen}
              setIsMobileMenuOpen={setIsMobileMenuOpen}
              setIsMeetingFormOpen={setIsMeetingFormOpen}
            />
          </div>
        </div>

        {/* Mobile Menu */}
        <MobileMenu 
          isMobileMenuOpen={isMobileMenuOpen}
          activeDropdown={activeDropdown}
          setActiveDropdown={setActiveDropdown}
          setIsMeetingFormOpen={setIsMeetingFormOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />
      </header>

      {/* Meeting Form Modal */}
      <MeetingForm isOpen={isMeetingFormOpen} onClose={() => setIsMeetingFormOpen(false)} />
    </>
  );
};

export default LayoutHeader;
