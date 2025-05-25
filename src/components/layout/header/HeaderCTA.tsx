import { Link } from "react-router-dom";
import { Calendar, ExternalLink, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderCTAProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (value: boolean) => void;
  setIsMeetingFormOpen: (value: boolean) => void;
}

const HeaderCTA = ({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  setIsMeetingFormOpen
}: HeaderCTAProps) => {
  return (
    <>
      {/* CTA Button - Moved to prominent position */}
      <div className="hidden lg:flex items-center">
        <Button
          onClick={() => setIsMeetingFormOpen(true)}
          className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
          rounded-full px-6 py-3">
          <Calendar className="mr-2 h-4 w-4" />
          Schedule Meeting
        </Button>
        <Button
          asChild
          variant="outline"
          className="ml-3 font-medium border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-colors rounded-full px-6 py-3"
        >
          <Link   to="/try-for-free">
            Try for Free
            <ExternalLink className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Mobile Menu Trigger */}
      <div className="flex items-center lg:hidden">
        <Button
          onClick={() => setIsMeetingFormOpen(true)}
          variant="outline"
          size="sm"
          className="mr-2 font-medium border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-colors "
        >
          <Calendar className="mr-2 h-4 w-4" />
          Schedule
        </Button>
        <button
          className="p-2 text-gray-700 hover:text-repoz-blue transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>
    </>
  );
};

export default HeaderCTA;