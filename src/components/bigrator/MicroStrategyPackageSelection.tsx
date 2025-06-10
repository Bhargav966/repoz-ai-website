import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

// Example nested data (replace with your real data or fetch dynamically)
const nestedPackages = {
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
      "Top Performers' Salary to Industry Mode": "content"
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

// Helper to get all checked leaf nodes
function getCheckedLeafNodes(tree, checkedMap, path = []) {
  let result = [];
  for (const [key, value] of Object.entries(tree)) {
    const currentPath = [...path, key];
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      result = result.concat(getCheckedLeafNodes(value, checkedMap, currentPath));
    } else {
      const nodeId = currentPath.join('/');
      if (checkedMap[nodeId]) {
        result.push(nodeId);
      }
    }
  }
  return result;
}

// Tree node component
const TreeNode = ({ nodeKey, value, path, checkedMap, setCheckedMap }) => {
  const isFolder = typeof value === 'object' && value !== null && !Array.isArray(value);
  const nodeId = [...path, nodeKey].join('/');
  const isChecked = !!checkedMap[nodeId];
  const [expanded, setExpanded] = useState(false);

  const handleCheck = (e) => {
    setCheckedMap((prev) => ({ ...prev, [nodeId]: e.target.checked }));
  };

  return (
    <li>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {isFolder && (
          <span style={{ cursor: 'pointer', marginRight: 4 }} onClick={() => setExpanded((v) => !v)}>
            {expanded ? '▼' : '▶'}
          </span>
        )}
        <input type="checkbox" checked={isChecked} onChange={handleCheck} />
        <span style={{ color: isFolder ? '#FFA500' : '#4682B4', marginRight: 4 }}>
          {isFolder ? '📁' : value === 'cube' ? '🟦' : '📄'}
        </span>
        <span>{nodeKey}</span>
      </div>
      {isFolder && expanded && (
        <ul style={{ marginLeft: 20 }}>
          {Object.entries(value).map(([childKey, childValue]) => (
            <TreeNode
              key={childKey}
              nodeKey={childKey}
              value={childValue}
              path={[...path, nodeKey]}
              checkedMap={checkedMap}
              setCheckedMap={setCheckedMap}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

const TreeView = ({ treeData, checkedMap, setCheckedMap }) => (
  <ul>
    {Object.entries(treeData).map(([key, value]) => (
      <TreeNode
        key={key}
        nodeKey={key}
        value={value}
        path={[]}
        checkedMap={checkedMap}
        setCheckedMap={setCheckedMap}
      />
    ))}
  </ul>
);

const MicroStrategyPackageSelection = ({ onNext }) => {
  const [checkedMap, setCheckedMap] = useState({});

  const handleNext = () => {
    const checkedLeafNodes = getCheckedLeafNodes(nestedPackages, checkedMap);
    if (checkedLeafNodes.length === 0) {
      toast({
        title: "No files selected",
        description: "Please select at least one file to continue.",
        variant: "destructive",
        style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
      });
      return;
    }
    onNext(checkedLeafNodes);
  };

  return (
    <div className="mt-6 p-4 border border-blue-200 rounded-md bg-blue-50 space-y-4">
      <h4 className="font-medium text-blue-700">Select MicroStrategy Packages</h4>
      <div style={{ maxHeight: 350, overflowY: 'auto', border: '1px solid #eee', borderRadius: 6, padding: 8, background: '#fff' }}>
        <TreeView treeData={nestedPackages} checkedMap={checkedMap} setCheckedMap={setCheckedMap} />
      </div>
      <Button
        onClick={handleNext}
        disabled={Object.values(checkedMap).every((v) => !v)}
        className="w-full bg-blue-600 hover:bg-blue-700"
      >
        Next
      </Button>
    </div>
  );
};

export default MicroStrategyPackageSelection;
