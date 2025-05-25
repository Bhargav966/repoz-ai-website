import { Link } from "react-router-dom";
import { Bell } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="w-full bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-8 h-8 rounded-lg grid place-items-center">
            <div className="text-white font-bold text-sm">AI</div>
          </div>
          <Link to="/" className="text-gray-900 font-medium text-lg">
            Report <span className="text-blue-600">Estimator</span>
          </Link>
        </div>
        
        
      </div>
    </nav>
  );
};

export default Navbar;
