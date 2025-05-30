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

  // Function to handle setting the source platform
  const handleSetSelectedSource = (platform: Platform) => {
    setSelectedSource(platform);
    // Reset target when source changes to ensure valid combination
    // This is crucial for disabling targets correctly
    const validCombinations: Record<Platform, Platform[]> = {
      cognos: ['tableau'],
      microstrategy: ['powerbi'],
      tableau: ['powerbi'],
      qlik: ['powerbi', 'looker'],
      powerbi: [], 
      businessobjects: [],
      oracle: [],
      ssrs: [],
      looker: []
    };
    const allowedTargets = validCombinations[platform] || [];
    if (!allowedTargets.includes(selectedTarget)) {
      setSelectedTarget(allowedTargets.length > 0 ? allowedTargets[0] : null as Platform); // Set to first allowed target or null
    }
  };


  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3">
            <SourcePanel 
              selectedSource={selectedSource}
              setSelectedSource={handleSetSelectedSource} 
              selectedTarget={selectedTarget} // Pass selectedTarget to SourcePanel for disabling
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
              selectedSource={selectedSource} // **FIXED: Pass the actual selectedSource state**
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