
import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";

interface CognosPackageSelectionProps {
  onNext: (selectedFiles: string[]) => void;
}

const CognosPackageSelection: React.FC<CognosPackageSelectionProps> = ({ onNext }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [availableFiles, setAvailableFiles] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Function to remove file extension for display purposes
  const getFileNameWithoutExtension = (fileName: string): string => {
    return fileName.replace(/\.[^/.]+$/, "");
  };

  // Fetch files from public/file directory
  useEffect(() => {
    const fetchFiles = async () => {
      try {
        setIsLoading(true);
        // Check for files WITH extensions (actual files)
        const commonFiles = [
          'Tableau data model report 1.twbx',
          'Tableau data model report 2.twbx'
        ];

        const existingFiles: string[] = [];
        
        // Check which files actually exist
        for (const fileName of commonFiles) {
          try {
            const response = await fetch(`/file/${fileName}`, { method: 'HEAD' });
            if (response.ok) {
              existingFiles.push(fileName);
            }
          } catch (error) {
            // File doesn't exist, continue checking others
            console.log(`File ${fileName} not found`);
          }
        }

        setAvailableFiles(existingFiles);
        
        if (existingFiles.length === 0) {
          toast({
            title: "No files found",
            description: "No files found in the public/file directory. Please add some .twbx or .pbix files.",
            variant: "destructive",
            style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
          });
        }
        
      } catch (error) {
        console.error("Error fetching files:", error);
        toast({
          title: "Error loading files",
          description: "Could not load files from the directory.",
          variant: "destructive",
          style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchFiles();
  }, []);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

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

  const handleNext = () => {
    if (selectedFiles.length === 0) {
      toast({
        title: "No files selected",
        description: "Please select at least one file to continue.",
        variant: "destructive",
        style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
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
          disabled={isLoading}
          className="flex items-center justify-between w-full border rounded-md px-3 py-2 bg-white text-left shadow-sm disabled:opacity-50"
        >
          <span>
            {isLoading 
              ? "Loading files..." 
              : selectedFiles.length > 0
                ? selectedFiles.map(getFileNameWithoutExtension).join(', ')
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
            {availableFiles.length > 0 ? (
              availableFiles.map((file) => (
                <div key={file} className="px-3 py-2 border-b last:border-b-0">
                  <label className="flex items-center cursor-pointer">
                    <Checkbox
                      checked={selectedFiles.includes(file)}
                      onCheckedChange={(checked) =>
                        handleFileCheckboxChange(file, checked === true)
                      }
                      className="mr-2"
                    />
                    <span className="text-sm">{getFileNameWithoutExtension(file)}</span>
                  </label>
                </div>
              ))
            ) : (
              <div className="px-3 py-2 text-gray-500 italic">
                {isLoading ? "Loading..." : "No files found in public/file directory"}
              </div>
            )}
          </div>
        )}
      </div>

      <Button
        onClick={handleNext}
        disabled={selectedFiles.length === 0 || isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700"
      >
        Next
      </Button>
    </div>
  );
};

export default CognosPackageSelection;
