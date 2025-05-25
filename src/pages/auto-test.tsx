
import React from 'react';
import { ReportProvider } from '@/context/ReportContext';
import Header from '@/components/auto-test/Header';
import ReportList from '@/components/auto-test/ReportList';
import ComparisonView from '@/components/auto-test/ComparisonView';
import  { useReportContext }  from '@/context/ReportContext';
import TryForFreeRedirectButton from '@/components/home/BackButton';
import { Layout } from 'lucide-react';
import LayoutHeader from '@/components/layout/header';

// Main component with ReportProvider
const AutoTestIndex = () => {
  return (
    <ReportProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <LayoutHeader />
        <Header />
        
        <main className="flex-1 py-[150px] px-4 sm:px-6 lg:px-8">
          <AppContent />
        </main>
        
      </div>
    </ReportProvider>
  );
};

// Separate component to use context inside
const AppContent = () => {
  const { selectedPowerBI, selectedTableau } = useReportContext();
  const bothSelected = selectedPowerBI && selectedTableau;
  
  return (
    <>
      <ReportList />
      {bothSelected && <ComparisonView />}
    </>
  );
};

export default AutoTestIndex;
