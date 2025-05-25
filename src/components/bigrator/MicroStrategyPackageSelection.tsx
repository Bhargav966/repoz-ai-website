import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";
import { FileText, Box, Folder } from 'lucide-react';

const microStrategyData = {
    "Human Resources Analysis Module": {
      "Attrition Analysis": {
        "Alert: Upcoming Departures": "content",
        "Attrition by Gender": "content",
        "Attrition by Location": "content",
        "Attrition by Recruiting Source": "content",
        "Copy of Employee Intelligent Cube": "cube",
        "Cube_Report_1": "content",
        "Departed Employees - Department Transfer Analysis": "content",
        "Departed Employees - Location Transfer Analysis": "content",
        "Departed Employees by Position Status - Monthly Trends": "content",
        "Departures by Division - Monthly Trends": "content",
        "Departures by Region - Monthly Trends": "content",
        "Employee Attrition - Monthly Trends": "content",
        "Employee Attrition Reason": "content",
        "Employee Details": "cube",
        "Employee Intelligent Cube": "cube",
        "New Intelligent Cube (1)": "cube",
        "Reasons for Departure": "content",
        "Report from Cube": "content"
      },
      "Benefit Analysis": {
        "Benefit Usage and Costs - Quarterly Trends": "content",
        "Benefit Usage by Employee Profile": "content",
        "Most Used Benefits by Number of Participants": "content",
        "Time Off Overview by Department": "content"
      },
      "Compensation Analysis": {
        "Overtime": {},
        "Planning": {},
        "Alert - Individual Salaries Above Industry Range": "content",
        "Alert - Individual Salaries Below Industry Range": "content",
        "Average Paid Salary to Industry Mode - Yearly Trend": "content",
        "Compensation Distribution by Division": "content",
        "Compensation Distribution by Employee Profile - Yearly Trend": "content",
        "Compensation Distribution by Region": "content",
        "Compensation Items - Yearly Trend": "content",
        "Salary and Bonus Distribution by Department": "content",
        "Salary and Bonus Distribution by Location": "content",
        "Salary by Employee Level": "content",
        "Top Performers’ Salary to Industry Mode": "content"
      },
      "Dashboards and Scorecards": {
        "Datasets": {},
        "MicroStrategy Office": {},
        "Attrition Scorecard": "content",
        "Compensation Scorecard": "content",
        "HR Director Dashboard": "content",
        "HR Performance Management Dashboard": "content",
        "HR Summary Dashboard": "content",
        "HR Summary Scorecard": "content",
        "Human Resources Analysis Dashboard": "content",
        "Recruitment Scorecard": "content"
      },
      "Recruitment Analysis": {
        "Hiring Process": {},
        "Hires by Recruiting Sources": "content",
        "Hiring Rate - Monthly Trends": "content",
        "New Hires by Division - Monthly Trends": "content",
        "New Hires by Position Status - Monthly Trends": "content",
        "New Hires by Region - Monthly Trends": "content",
        "Recent Hires": "content"
      }
    },
    "MicroStrategy Tutorial": {}
  };

const TreeNode = ({ label, data, path, selected, setSelected }) => {
  const [open, setOpen] = useState(false);
  const isLeaf = data === 'content' || data === 'cube';
  const childrenKeys = isLeaf ? [] : Object.keys(data);

  const handleCheck = (checked) => {
    const key = path.join('>');
    setSelected(prev => {
      if (checked) return { ...prev, [key]: true };
      const nxt = { ...prev }; delete nxt[key]; return nxt;
    });
  };

  return (
    <div className="ml-4">
      <label className="flex items-center cursor-pointer">
        <Checkbox
          checked={!!selected[path.join('>')]}
          onCheckedChange={handleCheck}
          className="mr-2"
        />
        {isLeaf
          ? data === 'cube'
            ? <Box className="mr-1" size={16}/>
            : <FileText className="mr-1" size={16}/>
          : <Folder className="mr-1" size={16}/>}
        <span
          onClick={() => !isLeaf && setOpen(o => !o)}
          className={`${!isLeaf ? 'cursor-pointer' : ''} ${isLeaf ? 'text-gray-800' : 'font-medium text-gray-800'}`}
        >
          {label}
        </span>
      </label>
      {open && !isLeaf && (
        <div className="mt-1">
          {childrenKeys.map(key => (
            <TreeNode
              key={key}
              label={key}
              data={data[key]}
              path={[...path, key]}
              selected={selected}
              setSelected={setSelected}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const MicroStrategyPackageSelection = ({ onDownload }) => {
  const [selectedItems, setSelectedItems] = useState({});
  const [showDropdown, setShowDropdown] = useState(false);

  const handleDownload = () => {
    if (Object.keys(selectedItems).length === 0) {
      toast({ title: 'No items selected', description: 'Please select at least one item.', variant: 'destructive' });
      return;
    }
    onDownload();
    toast({ title: 'Download started', description: 'Your file download has been initiated.' });
  };

  return (
    <div className="mt-6 p-4 border border-gray-200 rounded-md bg-gray-50 space-y-4">
      <h4 className="text-lg font-semibold text-gray-800">MicroStrategy Selection</h4>

      {/* Dropdown Trigger & Panel Wrapper */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowDropdown(d => !d)}
          className="flex items-center justify-between w-full border rounded-md px-3 py-2 bg-white text-left shadow-sm z-10"
        >
          <span>
            {Object.keys(selectedItems).length > 0
              ? `${Object.keys(selectedItems).length} item(s) selected`
              : "Select Reports"}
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
          <div className="absolute mt-1 w-full border rounded-md bg-white shadow-lg z-20 max-h-80 overflow-y-auto">
            {Object.keys(microStrategyData).map(rootKey => (
              <TreeNode
                key={rootKey}
                label={rootKey}
                data={microStrategyData[rootKey]}
                path={[rootKey]}
                selected={selectedItems}
                setSelected={setSelectedItems}
              />
            ))}
          </div>
        )}
      </div>

      <Button
        onClick={handleDownload}
        className="w-full bg-blue-600 hover:bg-blue-700"
      >
        Download
      </Button>
    </div>
  );
};

export default MicroStrategyPackageSelection;
