import React, { useState } from 'react';
import SourcePanel from './SourcePanel';
import TargetPanel from './TargetPanel';
import WorkspaceArea from './WorkspaceArea';
import { Platform } from './PlatformCard';
import { Button } from "@/components/ui/button";

const MigrationTool: React.FC = () => {
  // Default selections as per your requirement
  const [selectedSource, setSelectedSource] = useState<Platform>('cognos');
  const [selectedTarget, setSelectedTarget] = useState<Platform>('tableau');

  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3">
            <SourcePanel 
              selectedSource={selectedSource} 
              setSelectedSource={setSelectedSource} 
            />
          </div>
          
          <div className="lg:col-span-6">
            <WorkspaceArea 
              sourcePlatform={selectedSource} 
              targetPlatform={selectedTarget} 
            />
          </div>
          
          <div className="lg:col-span-3">
            <TargetPanel 
              selectedTarget={selectedTarget} 
              setSelectedTarget={setSelectedTarget} 
            />
          </div>
        </div>
      </div>
      {/* Fixed Schedule a Demo Button at bottom right */}
      {/* <div className="fixed bottom-4 right-4 b-[#063679]">
        <a href="/Contact">
        <Button className='bg-[#063679]'>
          Schedule a Demo
        </Button>
        </a>
      </div> */}
    </>
  );
};

export default MigrationTool;
