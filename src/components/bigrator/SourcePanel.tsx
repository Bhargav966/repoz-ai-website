import React from 'react';
import PlatformCard, { Platform } from './PlatformCard';
import { Server } from 'lucide-react';

interface SourcePanelProps {
  selectedSource: Platform | null;
  selectedTarget: Platform | null;
  setSelectedSource: (platform: Platform) => void;
}

const SourcePanel: React.FC<SourcePanelProps> = ({
  selectedSource,
  selectedTarget,
  setSelectedSource
}) => {
  const sources: Platform[] = ['cognos', 'microstrategy', 'qlik', 'tableau', 'businessobjects','oracle'];
  const validSources: Platform[] = ['cognos', 'microstrategy', 'qlik', 'tableau'];
  
  return (
    <div className="enterprise-panel">
      <h2 className="enterprise-title">
        <Server className="h-4 w-4 mr-2 text-primary" />
        Source Platforms
      </h2>
      <p className="enterprise-subtitle">Select or drag a source platform to begin migration</p>

      <div className="space-y-2">
        {sources.map((source) => {
          const disabled = !validSources.includes(source); // ✅ Don't disable if selectedTarget matches
          return (
            <PlatformCard
              key={source}
              platform={source}
              type="source"
              selected={selectedSource === source}
              onClick={() => {
                if (!disabled) setSelectedSource(source);
              }}
              disabled={disabled}
            />
          );
        })}
      </div>
    </div>
  );
};

export default SourcePanel;
