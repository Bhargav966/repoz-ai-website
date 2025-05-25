import React from 'react';
// Ensure correct import path for PlatformCard and Platform type
import PlatformCard, { Platform } from './PlatformCard';
import { Server } from 'lucide-react'; // Assuming lucide-react is installed

interface SourcePanelProps {
  selectedSource: Platform | null;
  setSelectedSource: (platform: Platform) => void;
}

const SourcePanel: React.FC<SourcePanelProps> = ({ selectedSource, setSelectedSource }) => {
  // Updated sources array with 'microstrategy'
  const sources: Platform[] = ['cognos','businessobjects','microstrategy','oracle','ssrs','qlik','tableau','powerbi'];

  return (
    <div className="enterprise-panel"> {/* Ensure this class is defined in your CSS */}
      <h2 className="enterprise-title"> {/* Ensure this class is defined in your CSS */}
        <Server className="h-4 w-4 mr-2 text-primary" /> {/* Ensure text-primary is defined in your Tailwind config */}
        Source Platforms
      </h2>
      <p className="enterprise-subtitle">Select or drag a source platform to begin migration</p> {/* Ensure this class is defined in your CSS */}

      <div className="space-y-2"> {/* Tailwind class for vertical spacing */}
        {sources.map((source) => (
          <PlatformCard
            key={source}
            platform={source} // 'source' is guaranteed to be a valid Platform type from the array
            type="source"
            selected={selectedSource === source}
            onClick={() => setSelectedSource(source)}
          />
        ))}
      </div>
    </div>
  );
};

export default SourcePanel;