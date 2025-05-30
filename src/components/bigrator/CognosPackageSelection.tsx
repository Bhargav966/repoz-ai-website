import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";

// Simulated .pbix files in public/file/
const pbixFiles = [
  'Tableau data model report1.twbx',
  'Tableau data model report2.twbx'
];

interface CognosPackageSelectionProps {
  onNext: (selectedFiles: string[]) => void;
}

const CognosPackageSelection: React.FC<CognosPackageSelectionProps> = ({ onNext }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Toggle dropdown
  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  // Close dropdown when clicking outside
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

  // Checkbox toggle
  const handleFileCheckboxChange = (fileName: string, isChecked: boolean) => {
    setSelectedFiles((prev) => {
      let updated: string[];
      if (isChecked) {
        updated = [...prev, fileName];
      } else {
        updated = prev.filter((f) => f !== fileName);
      }
      // Close dropdown after selecting a file
      setShowDropdown(false);
      return updated;
    });
  };

  // Handle next button click
  const handleNext = () => {
    if (selectedFiles.length === 0) {
      toast({
        title: "No files selected",
        description: "Please select at least one file to continue.",
        variant: "destructive",
      });
      return;
    }

    onNext(selectedFiles);
  };

  return (
    <div className="mt-6 p-4 border border-blue-200 rounded-md bg-blue-50 space-y-4">
      <h4 className="font-medium text-blue-700">Select Cognos Packages</h4>

      <div className="space-y-2 relative" ref={dropdownRef}>
        <label className="text-sm font-medium">Packages</label>

        <button
          type="button"
          onClick={toggleDropdown}
          className="flex items-center justify-between w-full border rounded-md px-3 py-2 bg-white text-left shadow-sm"
        >
          <span>
            {selectedFiles.length > 0
              ? selectedFiles.join(', ')
              : "Select files"}
          </span>

          <svg
            className={`w-4 h-4 ml-2 transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showDropdown && (
          <div className="absolute mt-1 w-full border rounded-md bg-white shadow-lg z-10 max-h-60 overflow-y-auto">
            {pbixFiles.map((file) => (
              <div key={file} className="px-3 py-2 border-b last:border-b-0">
                <label className="flex items-center cursor-pointer">
                  <Checkbox
                    checked={selectedFiles.includes(file)}
                    onCheckedChange={(checked) =>
                      handleFileCheckboxChange(file, checked === true)
                    }
                    className="mr-2"
                  />
                  <span className="text-sm">{file}</span>
                </label>
              </div>
            ))}

            {pbixFiles.length === 0 && (
              <div className="px-3 py-2 text-gray-500 italic">No files found</div>
            )}
          </div>
        )}
      </div>

      <Button
        onClick={handleNext}
        disabled={selectedFiles.length === 0}
        className="w-full bg-blue-600 hover:bg-blue-700"
      >
        Next
      </Button>
    </div>
  );
};

export default CognosPackageSelection;
