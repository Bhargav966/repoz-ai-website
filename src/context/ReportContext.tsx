
import React, { createContext, useContext, useState } from 'react';
import { PowerBIReport, TableauReport, ComparisonMetric } from '../types';
import { generateComparisonMetrics } from '../utils/mockData';

interface ReportContextType {
  selectedPowerBI: PowerBIReport | null;
  selectedTableau: TableauReport | null;
  comparisonMetrics: ComparisonMetric[];
  selectPowerBI: (report: PowerBIReport | null) => void;
  selectTableau: (report: TableauReport | null) => void;
  clearSelections: () => void;
}

const ReportContext = createContext<ReportContextType | undefined>(undefined);

export const ReportProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedPowerBI, setSelectedPowerBI] = useState<PowerBIReport | null>(null);
  const [selectedTableau, setSelectedTableau] = useState<TableauReport | null>(null);
  const [comparisonMetrics, setComparisonMetrics] = useState<ComparisonMetric[]>([]);

  const selectPowerBI = (report: PowerBIReport | null) => {
    setSelectedPowerBI(report);
    updateComparisonMetrics(report, selectedTableau);
  };

  const selectTableau = (report: TableauReport | null) => {
    setSelectedTableau(report);
    updateComparisonMetrics(selectedPowerBI, report);
  };

  const updateComparisonMetrics = (
    powerBI: PowerBIReport | null, 
    tableau: TableauReport | null
  ) => {
    if (powerBI && tableau) {
      const metrics = generateComparisonMetrics(powerBI, tableau);
      setComparisonMetrics(metrics);
    } else {
      setComparisonMetrics([]);
    }
  };

  const clearSelections = () => {
    setSelectedPowerBI(null);
    setSelectedTableau(null);
    setComparisonMetrics([]);
  };

  return (
    <ReportContext.Provider
      value={{
        selectedPowerBI,
        selectedTableau,
        comparisonMetrics,
        selectPowerBI,
        selectTableau,
        clearSelections,
      }}
    >
      {children}
    </ReportContext.Provider>
  );
};

export const useReportContext = (): ReportContextType => {
  const context = useContext(ReportContext);
  if (context === undefined) {
    throw new Error('useReportContext must be used within a ReportProvider');
  }
  return context;
};
