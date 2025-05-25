
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";

// Sample Tableau Packages data
const sampleTableauPackages = [
  { name: 'Go Data Warehouse', items: ['Core Product Results', 'New Order Methods', 'Promotion Success', 'Retailers Sales Targets', 'Bonus Report', 'Employee Satisfaction', 'Employee Training Cost'] },
  { name: 'Go Sales', items: ['Quarterly Sales Forecast', 'Sales Summary', 'Customer Contact Report', 'Customer Fulfilment Report'] },
  { name: 'Products', items: ['Product Overview', 'Inventory Status', 'Sales Performance', 'Product Lookup Insights', 'Product Inventory Report', 'Color and size Distribution', 'Brand Performance', 'Product Type Analysis', 'Order Trends', 'Seasonal Trends in Product Orders'] },
];

interface TableauPackageSelectionProps {
  onDownload: () => void;
}

const TableauPackageSelection: React.FC<TableauPackageSelectionProps> = ({ onDownload }) => {
  const [showPackageSelectionDropdown, setShowPackageSelectionDropdown] = useState(false);
  const [selectedTableauPackages, setSelectedTableauPackages] = useState<string[]>([]);
  const [selectedTableauPackageItems, setSelectedTableauPackageItems] = useState<{ [packageName: string]: string[] }>({});

  // Handle toggling the Tableau package selection dropdown visibility
  const handlePackageSelectionDropdownToggle = () => {
    setShowPackageSelectionDropdown(!showPackageSelectionDropdown);
  };

  // Handle selecting/deselecting a Tableau package
  const handleTableauPackageCheckboxChange = (packageName: string, isChecked: boolean) => {
    setSelectedTableauPackages(prev => {
      if (isChecked) {
        // Add package if checked
        if (!prev.includes(packageName)) {
          // Initialize selected items for this package to empty array if not already selected
          setSelectedTableauPackageItems(prevItems => ({ ...prevItems, [packageName]: [] }));
          return [...prev, packageName];
        }
      } else {
        // Remove package if unchecked
        setSelectedTableauPackageItems(prevItems => {
          const newItems = { ...prevItems };
          delete newItems[packageName]; // Remove item selection for unchecked package
          return newItems;
        });
        return prev.filter(name => name !== packageName);
      }
      return prev;
    });
  };

  // Handle toggling a report item within a Tableau package
  const handleReportItemToggle = (packageName: string, itemName: string) => {
    setSelectedTableauPackageItems(prev => {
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

  // Handle the Tableau migration download 
  const handleTableauMigrationInitiate = () => {
    if (selectedTableauPackages.length === 0) {
      toast({
        title: "No packages selected",
        description: "Please select at least one Tableau package to migrate.",
        variant: "destructive",
      });
      return;
    }

    // Check if at least one report is selected for each selected package
    const allSelectedPackagesHaveItems = selectedTableauPackages.every(pkgName =>
      selectedTableauPackageItems[pkgName] && selectedTableauPackageItems[pkgName].length > 0
    );

    if (!allSelectedPackagesHaveItems) {
      toast({
        title: "Incomplete selection",
        description: "Please select at least one report within each selected package.",
        variant: "destructive",
      });
      return;
    }

    console.log('Initiating Tableau migration with selections:', selectedTableauPackageItems);
    
    // Call the provided onDownload callback
    onDownload();

    toast({
      title: "Tableau Migration File Downloaded",
      description: "Tableau Migration Input file has been downloaded.",
    });
  };

  return (
    <div className="mt-6 p-4 border border-blue-200 rounded-md bg-blue-50 space-y-4">
      <h4 className="font-medium text-blue-700">Select Tableau WorkSpace</h4>
      
      <div className="space-y-2 relative">
        <label className="text-sm font-medium">WorkSpace</label>
        <button
          type="button"
          onClick={handlePackageSelectionDropdownToggle}
          className="flex items-center justify-between w-full border rounded-md px-3 py-2 bg-white text-left shadow-sm"
        >
          <span>
            {selectedTableauPackages.length > 0
              ? selectedTableauPackages.map(pkg => {
                  const items = selectedTableauPackageItems[pkg] || [];
                  return `${pkg}${items.length > 0 ? ` (${items.length} reports)` : ''}`;
                }).join(', ')
              : "Select WorkBook"}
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
            {sampleTableauPackages.map((pkg) => (
              <div key={pkg.name} className="px-3 py-2 border-b last:border-b-0">
                <label className="flex items-center cursor-pointer mb-2">
                  <Checkbox
                    checked={selectedTableauPackages.includes(pkg.name)}
                    onCheckedChange={(checked) => handleTableauPackageCheckboxChange(pkg.name, checked === true)}
                    className="mr-2"
                  />
                  <span className="font-medium text-gray-800">{pkg.name}</span>
                </label>
                
                {selectedTableauPackages.includes(pkg.name) && (
                  <div className="ml-6 space-y-2">
                    <label className="text-xs font-medium text-gray-600">Select WorkBook</label>
                    <div className="max-h-40 overflow-y-auto border rounded-md p-2 bg-gray-50">
                      {pkg.items.map(item => (
                        <label key={item} className="flex items-center cursor-pointer py-1">
                          <Checkbox
                            checked={(selectedTableauPackageItems[pkg.name] || []).includes(item)}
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
            {sampleTableauPackages.length === 0 && (
              <div className="px-3 py-2 text-gray-500 italic">No packages found</div>
            )}
          </div>
        )}
      </div>

      <Button
        onClick={handleTableauMigrationInitiate}
        disabled={
          selectedTableauPackages.length === 0 || 
          selectedTableauPackages.some(pkgName => 
            !selectedTableauPackageItems[pkgName] || 
            selectedTableauPackageItems[pkgName].length === 0
          )
        }
        className="w-full bg-blue-600 hover:bg-blue-700"
      >
        Download 
      </Button>
    </div>
  );
};

export default TableauPackageSelection;
