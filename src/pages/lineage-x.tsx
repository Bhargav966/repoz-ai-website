
import React, { useEffect, useState } from 'react';
import LineageTree from '@/components/tracelogic/LineageTree';
import FileUpload from '@/components/tracelogic/FileUpload';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import TryForFreeRedirectButton from '@/components/home/BackButton';
import LayoutHeader from '@/components/layout/header';
import ContactFormModal from '@/components/common/ContactForm';

const TraceLogicIndex = () => {
  const [isLoading, setIsLoading] = useState(false);
  // Sample lineage data - will be replaced by API response
  const [lineageData, setLineageData] = useState<Record<string, any>>({
    
  });

  const handleFileProcessed = (data: Record<string, any>) => {
    setLineageData(data);
  };

  const [isModalOpen, setModalOpen] = useState(false);
  
    useEffect(() => {
      const shouldShow = sessionStorage.getItem('showContactFormAfterNavigation');
      if (shouldShow === 'true') {
        console.log('Showing contact form after navigation to Viz Agent with 3 second delay');
        
        // Set a 3-second delay before showing the modal
        const timer = setTimeout(() => {
          setModalOpen(true);
        }, 3000);
  
        // Cleanup timer if component unmounts
        return () => clearTimeout(timer);
      }
    }, []);
  
    const handleFormSuccess = () => {
      console.log('Form submitted successfully, closing modal');
      setModalOpen(false);
    };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 px-4 py-8">
      <LayoutHeader />
      <div className="max-w-7xl mx-auto py-[5%] px-4">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl font-semibold text-slate-800 mb-3">Data Lineage <span className='text-blue-500'>Visualization</span></h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Interactive visualization of data flow and dependencies. Upload your file to see how data moves through your system
            and understand relationships between different components.
          </p>
        </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 mb-10 ">
          <Card className="bg-white/60 backdrop-blur-sm border-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Components</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                {Object.keys(lineageData).length} root components with multiple dependencies.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/60 backdrop-blur-sm border-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Connections</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Visualize upstream and downstream dependencies between components.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/60 backdrop-blur-sm border-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Impact Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Identify the impact of changes before they're implemented.
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="mb-8">
          <FileUpload 
            onFileProcessed={handleFileProcessed}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
        </div>
        
        <Card className="mb-8 bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Data Lineage <span className='text-blue-500'>Diagram</span></CardTitle>
            <CardDescription>
              Visualize the flow of data between different components of your system
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-slate-600">Processing your file...</p>
                </div>
              </div>
            ) : (
              <LineageTree data={lineageData} className="animate-scale-in" />
            )}
          </CardContent>
          
        </Card>
      </div>
      <ContactFormModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleFormSuccess}
      />
    </div>
  );
};

export default TraceLogicIndex;
