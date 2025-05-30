import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";

// Sample BOJ Packages data
const sampleBOJPackages = [
  { name: 'Go Data Warehouse', items: ['Core Product Results', 'New Order Methods', 'Promotion Success', 'Retailers Sales Targets', 'Bonus Report', 'Employee Satisfaction', 'Employee Training Cost'] },
  { name: 'Go Sales', items: ['Quarterly Sales Forecast', 'Sales Summary', 'Customer Contact Report', 'Customer Fulfilment Report'] },
  { name: 'Products', items: ['Product Overview', 'Inventory Status', 'Sales Performance', 'Product Lookup Insights', 'Product Inventory Report', 'Color and size Distribution', 'Brand Performance', 'Product Type Analysis', 'Order Trends', 'Seasonal Trends in Product Orders'] },
];

interface BOJPackageSelectionProps {
  onDownload: () => void;
}

const BOJPackageSelection: React.FC<BOJPackageSelectionProps> = ({ onDownload }) => {
  const [showPackageSelectionDropdown, setShowPackageSelectionDropdown] = useState(false);
  const [selectedBOJPackages, setSelectedBOJPackages] = useState<string[]>([]);
  const [selectedBOJPackageItems, setSelectedBOJPackageItems] = useState<{ [packageName: string]: string[] }>({});
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle toggling the BOJ package selection dropdown visibility
  const handlePackageSelectionDropdownToggle = () => {
    setShowPackageSelectionDropdown(!showPackageSelectionDropdown);
  };

  // Close dropdown on outside click
  useEffect(() => {
    if (!showPackageSelectionDropdown) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowPackageSelectionDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPackageSelectionDropdown]);

  // Handle selecting/deselecting a BOJ package
  const handleBOJPackageCheckboxChange = (packageName: string, isChecked: boolean) => {
    setSelectedBOJPackages(prev => {
      if (isChecked) {
        // Add package if checked
        if (!prev.includes(packageName)) {
          // Initialize selected items for this package to empty array if not already selected
          setSelectedBOJPackageItems(prevItems => ({ ...prevItems, [packageName]: [] }));
          return [...prev, packageName];
        }
      } else {
        // Remove package if unchecked
        setSelectedBOJPackageItems(prevItems => {
          const newItems = { ...prevItems };
          delete newItems[packageName]; // Remove item selection for unchecked package
          return newItems;
        });
        return prev.filter(name => name !== packageName);
      }
      return prev;
    });
  };

  // Handle toggling a report item within a BOJ package
  const handleReportItemToggle = (packageName: string, itemName: string) => {
    setSelectedBOJPackageItems(prev => {
      const currentItems = prev[packageName] || [];
      const newItems = currentItems.includes(itemName)
        ? currentItems.filter(item => item !== itemName) // Remove if already selected
        : [...currentItems, itemName]; // Add if not selected
      
      return {
        ...prev,
        [packageName]: newItems,
      };
    });
  };

  // Handle the BOJ migration download 
  const handleBOJMigrationInitiate = () => {
    if (selectedBOJPackages.length === 0) {
      toast({
        title: "No packages selected",
        description: "Please select at least one BOJ package to migrate.",
        variant: "destructive",
      });
      return;
    }

    // Check if at least one report is selected for each selected package
    const allSelectedPackagesHaveItems = selectedBOJPackages.every(pkgName =>
      selectedBOJPackageItems[pkgName] && selectedBOJPackageItems[pkgName].length > 0
    );

    if (!allSelectedPackagesHaveItems) {
      toast({
        title: "Incomplete selection",
        description: "Please select at least one report within each selected package.",
        variant: "destructive",
      });
      return;
    }

    console.log('Initiating BOJ migration with selections:', selectedBOJPackageItems);
    
    // Call the provided onDownload callback
    onDownload();

    toast({
      title: "BOJ Migration File Downloaded",
      description: "BOJ Proposed BI Model file has been downloaded.",
    });
  };

  return (
    <div className="mt-6 p-4 border border-blue-200 rounded-md bg-blue-50 space-y-4">
      <h4 className="font-medium text-blue-700">Select BOJ Universe</h4>
      
      <div className="space-y-2 relative" ref={dropdownRef}>
        <label className="text-sm font-medium">Universe</label>
        <button
          type="button"
          onClick={handlePackageSelectionDropdownToggle}
          className="flex items-center justify-between w-full border rounded-md px-3 py-2 bg-white text-left shadow-sm"
        >
          <span>
            {selectedBOJPackages.length > 0
              ? selectedBOJPackages.map(pkg => {
                  const items = selectedBOJPackageItems[pkg] || [];
                  return `${pkg}${items.length > 0 ? ` (${items.length} reports)` : ''}`;
                }).join(', ')
              : "Select Reports"}
          </span>
          <svg
            className={`w-4 h-4 ml-2 transition-transform duration-200 ${showPackageSelectionDropdown ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showPackageSelectionDropdown && (
          <div className="absolute mt-1 w-full border rounded-md bg-white shadow-lg z-10 max-h-60 overflow-y-auto">
            {sampleBOJPackages.map((pkg) => (
              <div key={pkg.name} className="px-3 py-2 border-b last:border-b-0">
                <label className="flex items-center cursor-pointer mb-2">
                  <Checkbox
                    checked={selectedBOJPackages.includes(pkg.name)}
                    onCheckedChange={(checked) => handleBOJPackageCheckboxChange(pkg.name, checked === true)}
                    className="mr-2"
                  />
                  <span className="font-medium text-gray-800">{pkg.name}</span>
                </label>
                
                {selectedBOJPackages.includes(pkg.name) && (
                  <div className="ml-6 space-y-2">
                    <label className="text-xs font-medium text-gray-600">Select Reports</label>
                    <div className="max-h-40 overflow-y-auto border rounded-md p-2 bg-gray-50">
                      {pkg.items.map(item => (
                        <label key={item} className="flex items-center cursor-pointer py-1">
                          <Checkbox
                            checked={(selectedBOJPackageItems[pkg.name] || []).includes(item)}
                            onCheckedChange={(checked) => handleReportItemToggle(pkg.name, item)}
                            className="mr-2"
                          />
                          <span className="text-sm">{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            {sampleBOJPackages.length === 0 && (
              <div className="px-3 py-2 text-gray-500 italic">No packages found</div>
            )}
          </div>
        )}
      </div>

      <Button
        onClick={handleBOJMigrationInitiate}
        disabled={
          selectedBOJPackages.length === 0 || 
          selectedBOJPackages.some(pkgName => 
            !selectedBOJPackageItems[pkgName] || 
            selectedBOJPackageItems[pkgName].length === 0
          )
        }
        className="w-full bg-blue-600 hover:bg-blue-700"
      >
        Download 
      </Button>
    </div>
  );
};

export default BOJPackageSelection;
