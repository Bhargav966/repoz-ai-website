import React from 'react';
import PlatformCard, { Platform } from './PlatformCard';
import { ArrowRightCircle } from 'lucide-react';

interface TargetPanelProps {
  selectedSource: Platform | null;
  selectedTarget: Platform | null;
  setSelectedTarget: (platform: Platform) => void;
}

const TargetPanel: React.FC<TargetPanelProps> = ({
  selectedSource,
  selectedTarget,
  setSelectedTarget
}) => {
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

  const targets: Platform[] = ['tableau', 'powerbi', 'looker'];
  const allowedTargets = selectedSource ? validCombinations[selectedSource] || [] : [];

  return (
    <div className="enterprise-panel">
      <h2 className="enterprise-title">
        <ArrowRightCircle className="h-4 w-4 mr-2 text-primary" />
        Target Platforms
      </h2>
      <p className="enterprise-subtitle">Select or drag a target platform to complete the migration path</p>

      <div className="space-y-2">
        {targets.map((target) => {
          const disabled =
            !selectedSource || !allowedTargets.includes(target) || selectedSource === target;

          return (
            <PlatformCard
              key={target}
              platform={target}
              type="target"
              selected={selectedTarget === target}
              onClick={() => {
                if (!disabled) setSelectedTarget(target);
              }}
              disabled={disabled}
            />
          );
        })}
      </div>
    </div>
  );
};

export default TargetPanel;
