import React, { useState, useEffect } from 'react';
import { PowerBIReport, TableauReport } from '@/types';
import { useReportContext } from '@/context/ReportContext';
import ReportCard from './ReportCard';


const ReportList: React.FC = () => {
  const {
    selectedPowerBI,
    selectedTableau,
    selectPowerBI,
    selectTableau,
    clearSelections,
  } = useReportContext();

  // State for Tableau dropdowns
  const [tableauProject, setTableauProject] = useState("select project");
  const [tableauWorkbook, setTableauWorkbook] = useState("workbook");
  const [tableauDashboard, setTableauDashboard] = useState("dashboard");

  // State for Power BI dropdowns
  const [powerBIWorkspace, setPowerBIWorkspace] = useState("workspace");
  const [powerBIReport, setPowerBIReport] = useState("report");
  const [powerBIPage, setPowerBIPage] = useState("page");

  // Tableau dropdown handlers
  const handleProjectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setTableauProject(event.target.value);
    console.log('Selected Project (Tableau):', event.target.value);
  };

  const handleWorkbookChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setTableauWorkbook(event.target.value);
    console.log('Selected Workbook (Tableau):', event.target.value);
  };

  const handleDashboardChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setTableauDashboard(event.target.value);
    console.log('Selected Dashboard (Tableau):', event.target.value);
  };

  // Power BI dropdown handlers
  const handleWorkspaceChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setPowerBIWorkspace(event.target.value);
    console.log('Selected Workspace (Power BI):', event.target.value);
  };

  const handleReportChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setPowerBIReport(event.target.value);
    console.log('Selected Report (Power BI):', event.target.value);
  };

  const handlePageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setPowerBIPage(event.target.value);
    console.log('Selected Page (Power BI):', event.target.value);
  };

  // When all dropdowns are selected, update the context with dummy report objects.
  useEffect(() => {
    const validTableau = tableauProject !== "select project" &&
                           tableauWorkbook !== "workbook" &&
                           tableauDashboard !== "dashboard";
    const validPowerBI = powerBIWorkspace !== "workspace" &&
                         powerBIReport !== "report" &&
                         powerBIPage !== "page";

    if (validTableau && validPowerBI) {
      const dummyPowerBIReport: PowerBIReport = {
        id: 'dummy-powerbi',
        name: powerBIReport,
        description: "Dummy Power BI report based on dropdown selections.",
        author: "System",
        lastModified: new Date().toLocaleDateString(),
        workspace: powerBIWorkspace,
        refreshDate: new Date().toLocaleDateString(),
        metrics: [],
      };

      const dummyTableauReport: TableauReport = {
        id: 'dummy-tableau',
        name: tableauDashboard,
        description: "Dummy Tableau report based on dropdown selections.",
        author: "System",
        lastModified: new Date().toLocaleDateString(),
        project: tableauProject,
        site: tableauWorkbook,
        metrics: [],
      };

      if (selectedPowerBI?.id !== dummyPowerBIReport.id) {
        selectPowerBI(dummyPowerBIReport);
      }
      if (selectedTableau?.id !== dummyTableauReport.id) {
        selectTableau(dummyTableauReport);
      }
    } else {
      // If not all dropdowns are valid, clear the context selections.
      clearSelections();
    }
  }, [tableauProject, tableauWorkbook, tableauDashboard, powerBIWorkspace, powerBIReport, powerBIPage]);

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tableau Dropdown Section */}
        <div className="space-y-6 animate-slide-up border-2 p-2 border-dashed rounded-lg">
          <div>
            <div className="inline-flex items-center space-x-2 mb-4">
              <div className="w-3 h-3 bg-tableau rounded-full bg-blue-500"></div>
              <h2 className="text-2xl font-semibold">Tableau Report</h2>
            </div>
            <p className="text-muted-foreground mb-6">
              Select a <span className='text-blue-700'>Tableau</span> report to compare with a <span className='text-blue-700'>Power BI</span> report
            </p>
            <div className="space-y-4">
              <div>
                <label htmlFor="project" className="block text-sm font-medium text-gray-700">
                  Project
                </label>
                <select
                  id="project"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  value={tableauProject}
                  onChange={handleProjectChange}
                >
                  <option value="select project">Select Project</option>
                  <option value="analytics">Analytics</option>
                </select>
              </div>
              <div>
                <label htmlFor="workbook" className="block text-sm font-medium text-gray-700">
                  WorkBook
                </label>
                <select
                  id="workbook"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  value={tableauWorkbook}
                  onChange={handleWorkbookChange}
                >
                  <option value="workbook">Select Work Book</option>
                  <option value="health-care">Health Care</option>
                </select>
              </div>
              <div>
                <label htmlFor="dashboard" className="block text-sm font-medium text-gray-700">
                  DashBoard
                </label>
                <select
                  id="dashboard"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  value={tableauDashboard}
                  onChange={handleDashboardChange}
                >
                  <option value="dashboard">Select DashBoard</option>
                  <option value="health-care-dashboard">Health Care Dashboard</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Power BI Dropdown Section */}
        <div className="space-y-6 animate-slide-up border-2 p-2 border-dashed rounded-lg" style={{ animationDelay: '100ms' }}>
          <div>
            <div className="inline-flex items-center space-x-2 mb-4">
              <div className="w-3 h-3 bg-powerbi rounded-full bg-blue-500"></div>
              <h2 className="text-2xl font-semibold">Power BI Report</h2>
            </div>
            <p className="text-muted-foreground mb-6">
              Select a <span className='text-blue-700'>Power BI</span> report to compare with a <span className='text-blue-700'>Tableau</span> report
            </p>
            <div className="space-y-4">
              <div>
                <label htmlFor="workspace" className="block text-sm font-medium text-gray-700">
                  WorkSpace
                </label>
                <select
                  id="workspace"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  value={powerBIWorkspace}
                  onChange={handleWorkspaceChange}
                >
                  <option value="workspace">Select WorkSpace</option>
                  <option value="finance">Finance</option>
                </select>
              </div>
              <div>
                <label htmlFor="report" className="block text-sm font-medium text-gray-700">
                  Report
                </label>
                <select
                  id="report"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  value={powerBIReport}
                  onChange={handleReportChange}
                >
                  <option value="report">Select Report</option>
                  <option value="health-care">Health Care</option>
                </select>
              </div>
              <div>
                <label htmlFor="page" className="block text-sm font-medium text-gray-700">
                  Page
                </label>
                <select
                  id="page"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  value={powerBIPage}
                  onChange={handlePageChange}
                >
                  <option value="page">Select Page</option>
                  <option value="select-page">Page 1</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportList;
