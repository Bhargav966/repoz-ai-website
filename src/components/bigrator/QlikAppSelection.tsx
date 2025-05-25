import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

// Sample Qlik Apps data
const sampleQlikApps = [
  'Sales Analysis Dashboard',
  'Operations Overview',
  'Customer Insights',
  'Financial Performance',
  'Inventory Management',
  'Marketing Campaign Analytics',
  'Employee Performance',
  'Product Development Tracker',
  'Supply Chain Visualization',
  'Market Research Results'
];

interface QlikAppSelectionProps {
  onDownload: (app: string) => void;
}

const QlikAppSelection: React.FC<QlikAppSelectionProps> = ({ onDownload }) => {
  const [showAppsDropdown, setShowAppsDropdown] = useState(false);
  const [selectedApp, setSelectedApp] = useState<string | null>(null);

  const handleAppChange = (appName: string) => {
    setSelectedApp(prev => (prev === appName ? null : appName));
  };

  const handleAppsDropdownToggle = () => {
    setShowAppsDropdown(!showAppsDropdown);
  };

  const handleDownload = () => {
    if (!selectedApp) {
      toast({
        title: "No app selected",
        description: "Please select one Qlik app.",
        variant: "destructive",
      });
      return;
    }

    console.log('Selected Qlik app:', selectedApp);
    onDownload(selectedApp);

    toast({
      title: "Qlik App Selected",
      description: `“${selectedApp}” selected for migration.`,
    });
  };

  return (
    <div className="mt-6 p-4 border border-blue-200 rounded-md bg-blue-50 space-y-4">
      <h4 className="font-medium text-blue-700">Select Qlik App</h4>
      
      <div className="space-y-2 relative">
        <label className="text-sm font-medium">App</label>
        <button
          type="button"
          onClick={handleAppsDropdownToggle}
          className="flex items-center justify-between w-full border rounded-md px-3 py-2 bg-white text-left shadow-sm"
        >
          <span>
            {selectedApp
              ? selectedApp
              : "Select an app"}
          </span>
          <svg
            className={`w-4 h-4 ml-2 transition-transform duration-200 ${showAppsDropdown ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showAppsDropdown && (
          <div className="absolute mt-1 w-full border rounded-md bg-white shadow-lg z-10 max-h-60 overflow-y-auto">
            {sampleQlikApps.map((app) => (
              <label key={app} className="flex items-center px-3 py-2 border-b last:border-b-0 cursor-pointer">
                <input
                  type="radio"
                  name="qlik-app"
                  value={app}
                  checked={selectedApp === app}
                  onChange={() => handleAppChange(app)}
                  className="mr-2"
                />
                <span className="text-sm">{app}</span>
              </label>
            ))}
            {sampleQlikApps.length === 0 && (
              <div className="px-3 py-2 text-gray-500 italic">No apps found</div>
            )}
          </div>
        )}
      </div>

      <Button
        onClick={handleDownload}
        disabled={!selectedApp}
        className="w-full bg-blue-600 hover:bg-blue-700"
      >
        Download
      </Button>

      {selectedApp && (
        <p className="mt-2 text-sm text-blue-800">
          Selected app: <strong>{selectedApp}</strong>
        </p>
      )}
    </div>
  );
};

export default QlikAppSelection;
