import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";

const pbixFiles = [
  'orders joins.pbix',
  'appointments joins.pbix',
  'Ecommerce Dashboard.pbix',
];

interface TableauPackageSelectionProps {
  onNext: (selectedFiles: string[]) => void;
}

const TableauPackageSelection: React.FC<TableauPackageSelectionProps> = ({ onNext }) => {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showDropdown]);

  const handleFileSelect = (fileName: string, isChecked: boolean) => {
    setSelectedFiles(prev =>
      isChecked ? [...prev, fileName] : prev.filter(name => name !== fileName)
    );
    setShowDropdown(false); // Close dropdown after selection
  };

  const handleNext = () => {
    if (selectedFiles.length === 0) {
      toast({
        title: "No files selected",
        description: "Please select at least one file.",
        variant: "destructive"
      });
      return;
    }
    onNext(selectedFiles);
  };

  return (
    <div className="mt-6 p-4 border border-blue-200 rounded-md bg-blue-50 space-y-4">
      <h4 className="font-medium text-blue-700">Tableau Selection</h4>

      <div className="space-y-2 relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setShowDropdown(prev => !prev)}
          className="flex items-center justify-between w-full border rounded-md px-3 py-2 bg-white text-left shadow-sm"
        >
          <span>
            {selectedFiles.length > 0
              ? selectedFiles.join(', ')
              : "Select Files"}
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
          <div
            className="absolute mt-1 w-full border rounded-md bg-white shadow-lg z-10 max-h-60 overflow-y-auto"
            onMouseDown={(e) => e.stopPropagation()}
          >
            {pbixFiles.map(file => (
              <label key={file} className="flex items-center px-3 py-2 cursor-pointer">
                <Checkbox
                  checked={selectedFiles.includes(file)}
                  onCheckedChange={(checked) => handleFileSelect(file, checked === true)}
                  className="mr-2"
                />
                <span>{file}</span>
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
        disabled={selectedFiles.length === 0}
        className="w-full bg-blue-600 hover:bg-blue-700"
      >
        Next
      </Button>
    </div>
  );
};

export default TableauPackageSelection;
