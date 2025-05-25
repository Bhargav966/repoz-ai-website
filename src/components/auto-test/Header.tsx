
import React from 'react';
import { useReportContext } from '@/context/ReportContext';
import Button from './Button';

const Header: React.FC = () => {
  const { selectedPowerBI, selectedTableau, clearSelections } = useReportContext();
  const bothSelected = selectedPowerBI && selectedTableau;
  
  return (
    <header className="glassmorphism relative top-[110px] z-10 border-b px-6 py-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
        <div className="absolute top-[20px] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
      <h1 className="text-4xl font-bold tracking-tight">Auto Test</h1>
      <p className="text-sm text-muted-foreground">
        Compare and validate your <span className='text-blue-500'>Power BI and Tableau reports</span>
      </p>
   </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {(selectedPowerBI || selectedTableau) && (
            <Button 
              variant="ghost" 
              size="sm"
              onClick={clearSelections}
            >
              Clear Selections
            </Button>
          )}
          <div className="flex items-center space-x-2">
            <div className={` h-2 w-2 rounded-full ${selectedTableau ? 'bg-blue-500' : 'bg-muted'}`}></div>
            <span className="text-blue-700 font-medium">Tableau</span>
          </div>
          
          <div className="flex items-center space-x-2 ">
            <div className={` h-2 w-2 rounded-full ${selectedPowerBI ? 'bg-blue-500' : 'bg-muted'}`}></div>
            <span className="text-blue-700 font-medium ">Power BI</span>
          </div>
          
          
          
          {bothSelected && (
            <Button size="sm">
              Start Comparison
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
