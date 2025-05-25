import React from 'react';
import PlatformCard, { Platform } from './PlatformCard';
import { ArrowRightCircle } from 'lucide-react';

interface TargetPanelProps {
  selectedTarget: Platform | null;
  setSelectedTarget: (platform: Platform) => void;
}

const TargetPanel: React.FC<TargetPanelProps> = ({ selectedTarget, setSelectedTarget }) => {
  const targets: Platform[] = ['tableau', 'powerbi', 'looker'];

  return (
    <div className="enterprise-panel">
      <h2 className="enterprise-title">
        <ArrowRightCircle className="h-4 w-4 mr-2 text-primary" />
        Target Platforms
      </h2>
      <p className="enterprise-subtitle">Select or drag a target platform to complete the migration path</p>
      
      <div className="space-y-2">
        {targets.map((target) => (
          <PlatformCard 
            key={target} 
            platform={target} 
            type="target"
            selected={selectedTarget === target}
            onClick={() => setSelectedTarget(target)}
          />
        ))}
      </div>
    </div>
  );
};

export default TargetPanel;
