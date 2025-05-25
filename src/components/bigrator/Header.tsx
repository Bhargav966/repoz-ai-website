import React from 'react';
import { Button } from "@/components/ui/button";
import { FileText, ArrowRight, Briefcase } from "lucide-react";

const Header = () => {
  return (
    <header className="w-full bg-[#063679] relative top-[88px] text-white px-4 py-3 shadow-sm border-b border-gray-200">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2 p-1">
          <Briefcase className="h-5 w-5" />
          <h1 className="text-xl font-medium">Smart Ai Migrator</h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
