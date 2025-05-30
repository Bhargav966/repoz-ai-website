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

interface QlikAppSelectionProps {
  onNext: (selectedFiles: string[]) => void;
}

const QlikAppSelection: React.FC<QlikAppSelectionProps> = ({ onNext }) => {
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: boolean }>({});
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

  const handleCheck = (file: string, checked: boolean) => {
    setSelectedItems(prev => {
      const next = { ...prev };
      if (checked) next[file] = true;
      else delete next[file];
      return next;
    });
    setShowDropdown(false); // Close dropdown after selection
  };

  const handleNext = () => {
    const selectedFiles = Object.keys(selectedItems);
    if (selectedFiles.length === 0) {
      toast({
        title: 'No items selected',
        description: 'Please select at least one item.',
        variant: 'destructive'
      });
      return;
    }
    onNext(selectedFiles);
  };

  return (
    <div className="mt-6 p-4 border border-gray-200 rounded-md bg-gray-50 space-y-4">
      <h4 className="text-lg font-semibold text-gray-800">Qlik Selection</h4>

      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setShowDropdown(d => !d)}
          className="flex items-center justify-between w-full border rounded-md px-3 py-2 bg-white text-left shadow-sm z-10"
        >
          <span>
            {Object.keys(selectedItems).length > 0
              ? Object.keys(selectedItems).join(', ')
              : "Select Reports"}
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
            className="absolute mt-1 w-full border rounded-md bg-white shadow-lg z-20 max-h-60 overflow-y-auto"
            onMouseDown={(e) => e.stopPropagation()}
          >
            {pbixFiles.map(file => (
              <label
                key={file}
                className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
              >
                <Checkbox
                  checked={!!selectedItems[file]}
                  onCheckedChange={(checked) => handleCheck(file, checked === true)}
                  className="mr-2"
                />
                <FileText className="mr-2 text-blue-500" size={16} />
                <span className="text-sm text-gray-800">{file}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <Button
        onClick={handleNext}
        className="w-full bg-blue-600 hover:bg-blue-700"
        disabled={Object.keys(selectedItems).length === 0}
      >
        Next
      </Button>
    </div>
  );
};

export default QlikAppSelection;
