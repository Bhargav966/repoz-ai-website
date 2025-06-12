
import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";

interface CognosPackageSelectionProps {
  onNext: (selectedFolders: string[]) => void;
}

interface FolderContents {
  [folderName: string]: string[];
}

const CognosPackageSelection: React.FC<CognosPackageSelectionProps> = ({ onNext }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedFolders, setSelectedFolders] = useState<string[]>([]);
  const [availableFolders, setAvailableFolders] = useState<string[]>([]);
  const [folderContents, setFolderContents] = useState<FolderContents>({});
  const [isLoading, setIsLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Function to remove file extension for display purposes
  const getFileNameWithoutExtension = (fileName: string): string => {
    return fileName.replace(/\.[^/.]+$/, "");
  };

  // Fetch folders and their contents from public/products/products directory
  useEffect(() => {
    const fetchFolders = async () => {
      try {
        setIsLoading(true);
        
        // Define the specific folder structure you mentioned
        const folderStructure = {
          'products': ['Tableau data model report 1.twbx', 'Tableau data model report 2.twbx']
        };

        const existingFolders: string[] = [];
        const contents: FolderContents = {};
        
        // Check which folders and files actually exist
        for (const [folderName, files] of Object.entries(folderStructure)) {
          const folderFiles: string[] = [];
          
          for (const fileName of files) {
            try {
              // Check in public/products/products/ path
              const response = await fetch(`/products/products/${fileName}`, { method: 'HEAD' });
              if (response.ok) {
                folderFiles.push(fileName);
              }
            } catch (error) {
              console.log(`File products/products/${fileName} not found`);
            }
          }
          
          // Only include folders that have at least one file
          if (folderFiles.length > 0) {
            existingFolders.push(folderName);
            contents[folderName] = folderFiles;
          }
        }

        setAvailableFolders(existingFolders);
        setFolderContents(contents);
        
        if (existingFolders.length === 0) {
          toast({
            title: "No folders found",
            description: "No folders found in the public/products/products directory. Please add some package folders.",
            variant: "destructive",
            style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
          });
        }
        
      } catch (error) {
        console.error("Error fetching folders:", error);
        toast({
          title: "Error loading folders",
          description: "Could not load folders from the directory.",
          variant: "destructive",
          style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchFolders();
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

  const handleFolderCheckboxChange = (folderName: string, isChecked: boolean) => {
    setSelectedFolders((prev) => {
      let updated: string[];
      if (isChecked) {
        updated = [...prev, folderName];
      } else {
        updated = prev.filter((f) => f !== folderName);
      }
      // Close dropdown after selecting a folder
      setShowDropdown(false);
      return updated;
    });
  };

  const handleNext = () => {
    if (selectedFolders.length === 0) {
      toast({
        title: "No folders selected",
        description: "Please select at least one folder to continue.",
        variant: "destructive",
        style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
      });
      return;
    }

    onNext(selectedFolders);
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
              ? "Loading folders..." 
              : selectedFolders.length > 0
                ? selectedFolders.join(', ')
                : "Select folders"}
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
            {availableFolders.length > 0 ? (
              availableFolders.map((folder) => (
                <div key={folder} className="px-3 py-2 border-b last:border-b-0">
                  <label className="flex items-center cursor-pointer">
                    <Checkbox
                      checked={selectedFolders.includes(folder)}
                      onCheckedChange={(checked) =>
                        handleFolderCheckboxChange(folder, checked === true)
                      }
                      className="mr-2"
                    />
                    <div className="flex-1">
                      <span className="text-sm font-medium">{folder}</span>
                      <div className="text-xs text-gray-500 mt-1">
                        Contains: {folderContents[folder]?.map(getFileNameWithoutExtension).join(', ') || 'No files'}
                      </div>
                    </div>
                  </label>
                </div>
              ))
            ) : (
              <div className="px-3 py-2 text-gray-500 italic">
                {isLoading ? "Loading..." : "No folders found in public/products/products directory"}
              </div>
            )}
          </div>
        )}
      </div>

      <Button
        onClick={handleNext}
        disabled={selectedFolders.length === 0 || isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700"
      >
        Next
      </Button>
    </div>
  );
};

export default CognosPackageSelection;
