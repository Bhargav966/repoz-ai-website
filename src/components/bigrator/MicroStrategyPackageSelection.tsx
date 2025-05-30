import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";
import { FileText } from 'lucide-react';

const pbixFiles = [
  'orders joins.pbix',
  'Ecommerce Dashboard.pbix',
  'appointments joins.pbix'
];

interface MicroStrategyPackageSelectionProps {
  onNext: (selectedFiles: string[]) => void;
}

const MicroStrategyPackageSelection: React.FC<MicroStrategyPackageSelectionProps> = ({ onNext }) => {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle outside click to close dropdown
  useEffect(() => {
    if (!showDropdown) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showDropdown]);

  const handleCheckboxChange = (filename: string, isChecked: boolean) => {
    setSelectedFiles(prev => {
      let updated: string[];
      if (isChecked) {
        updated = [...prev, filename];
      } else {
        updated = prev.filter(f => f !== filename);
      }
      return updated;
    });
    // Close dropdown after selection
    setShowDropdown(false);
  };

  const handleNext = () => {
    if (selectedFiles.length === 0) {
      toast({
        title: "No files selected",
        description: "Please select at least one file to continue.",
        variant: "destructive"
      });
      return;
    }
    onNext(selectedFiles);
  };

  // Helper to display selected file names
  const renderSelectedFiles = () => {
    if (selectedFiles.length === 0) return "Select Files";
    if (selectedFiles.length === 1) return selectedFiles[0];
    return `${selectedFiles.length} files selected: ${selectedFiles.join(', ')}`;
  };

  return (
    <div className="mt-6 p-4 border border-gray-200 rounded-md bg-gray-50 space-y-4">
      <h4 className="text-lg font-semibold text-gray-800">MicroStrategy Selection</h4>

      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setShowDropdown(d => !d)}
          className="flex items-center justify-between w-full border rounded-md px-3 py-2 bg-white text-left shadow-sm"
        >
          <span className="truncate">
            {renderSelectedFiles()}
          </span>
          <svg
            className={`w-4 h-4 ml-2 transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showDropdown && (
          <div className="absolute mt-1 w-full border rounded-md bg-white shadow-lg z-20 max-h-60 overflow-y-auto">
            {pbixFiles.map(file => (
              <label key={file} className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer">
                <Checkbox
                  checked={selectedFiles.includes(file)}
                  onCheckedChange={(checked) => handleCheckboxChange(file, checked === true)}
                  className="mr-2"
                />
                <FileText className="mr-2 text-blue-500" size={16} />
                <span className="text-sm text-gray-800">{file}</span>
              </label>
            ))}
            {pbixFiles.length === 0 && (
              <div className="px-3 py-2 text-gray-500 italic">No files found</div>
            )}
          </div>
        )}
      </div>

      <Button
        onClick={handleNext}
        className="w-full bg-blue-600 hover:bg-blue-700"
        disabled={selectedFiles.length === 0}
      >
        Next
      </Button>
    </div>
  );
};

export default MicroStrategyPackageSelection;
