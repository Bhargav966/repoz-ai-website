import React, { useState } from 'react';
import { Platform } from './PlatformCard';
import ConfigForm from './ConfigForm';
import { ArrowRight, MoveHorizontal } from 'lucide-react';
import PlatformCard from './PlatformCard';

interface WorkspaceAreaProps {
  sourcePlatform: Platform | null;
  targetPlatform: Platform | null;
}

const WorkspaceArea: React.FC<WorkspaceAreaProps> = ({ sourcePlatform, targetPlatform }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  return (
    <div 
      className={`border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 p-4 flex-1 min-h-[500px] ${
        isDragOver ? 'border-primary bg-primary/5' : ''
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {!sourcePlatform && !targetPlatform ? (
        <div className="h-full flex items-center justify-center">
          <div className="text-center text-gray-500 bg-white border-gray-200 p-6 rounded-md shadow-sm">
            <MoveHorizontal className="mx-auto h-10 w-10 mb-3 text-gray-400" />
            <p className="mb-2 font-medium">Configure Migration Path</p>
            <p className="text-sm">Drag and drop or select platforms from the side panels</p>
          </div>
        </div>
      ) : (
        <div>
          {sourcePlatform && targetPlatform ? (
            <div className="mb-4 flex items-center justify-center gap-4 p-3 bg-white rounded-md border border-gray-200 shadow-sm">
              <PlatformCard platform={sourcePlatform} showName={true} compact={true} type={'source'} />
              <ArrowRight className="h-5 w-5 text-primary" />
              <PlatformCard platform={targetPlatform} showName={true} compact={true} type={'source'} />
            </div>
          ) : (
            <div className="mb-4 text-center bg-white p-3 rounded-md border border-gray-200 shadow-sm">
              {sourcePlatform ? 
                <p className="text-gray-700">
                  <span className="capitalize font-medium">{sourcePlatform}</span> → <span className="text-primary font-medium">Select a target platform</span>
                </p> : 
                <p className="text-gray-700">
                  <span className="text-primary font-medium">Select a source platform</span> → Target
                </p>
              }
            </div>
          )}
          
          <div className="bg-white p-4 rounded-md border border-gray-200 shadow-sm">
            <ConfigForm 
              sourcePlatform={sourcePlatform} 
              targetPlatform={targetPlatform} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkspaceArea;
