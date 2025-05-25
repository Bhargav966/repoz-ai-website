
import React, { useState, useEffect, useRef } from 'react';
import LineageNode from './lineage/LineageNode';
import SearchBar from './SearchBar';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

interface LineageTreeProps {
  data: Record<string, any>;
  className?: string;
}

const LineageTree: React.FC<LineageTreeProps> = ({ data, className }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [matchPaths, setMatchPaths] = useState<string[][]>([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [expandedNodes, setExpandedNodes] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Handle search
  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setMatchPaths([]);
    setCurrentMatchIndex(0);
  };
  
  // Store paths to matched nodes
  const handleMatchFound = (path: string[]) => {
    setMatchPaths((prev) => {
      // Check if this path is already stored to avoid duplicates
      const pathStr = path.join('->');
      const exists = prev.some(p => p.join('->') === pathStr);
      
      if (!exists) {
        return [...prev, path];
      }
      
      return prev;
    });
  };
  
  // Track node expansion/collapse
  const handleNodeToggle = (nodeName: string, isExpanded: boolean) => {
    setExpandedNodes(prev => {
      if (isExpanded && !prev.includes(nodeName)) {
        return [...prev, nodeName];
      }
      if (!isExpanded && prev.includes(nodeName)) {
        return prev.filter(name => name !== nodeName);
      }
      return prev;
    });
  };
  
  // Show toast with match count when search results update
  useEffect(() => {
    if (matchPaths.length > 0 && searchTerm) {
      toast(`Found ${matchPaths.length} match${matchPaths.length > 1 ? 'es' : ''}`, {
        description: 'Nodes highlighted and expanded to show matches',
        duration: 3000,
      });
    }
  }, [matchPaths.length, searchTerm]);
  
  return (
    <div className={cn('lineage-tree', className)}>
      <div className="sticky top-0 z-10 mb-6">
        <SearchBar onSearch={handleSearch} className="mb-4 max-w-lg mx-auto" />
      </div>
      
      <Card className="lineage-diagram-container p-6 relative overflow-auto bg-slate-50/80">
        <div ref={containerRef} className="diagram-content min-w-[800px] min-h-[500px] relative">
          {/* This forms the main lineage diagram with nodes and connectors */}
          <div className="root-nodes flex flex-col gap-8">
            {Object.keys(data).map((key, index) => {
              // Alternate root node colors for better visual distinction
              const rootColors: Array<'blue' | 'purple' | 'red' | 'teal'> = ['blue', 'purple'];
              const color = rootColors[index % rootColors.length];
              
              return (
                <LineageNode
                  key={key}
                  name={key}
                  data={data[key]}
                  searchTerm={searchTerm}
                  expanded={expandedNodes.includes(key)}
                  onMatchFound={handleMatchFound}
                  color={color}
                  isRoot={true}
                  onToggle={(isExpanded) => handleNodeToggle(key, isExpanded)}
                />
              );
            })}
          </div>
        </div>
      </Card>
      
      <footer className="mt-6 text-center text-sm text-blue-500">
        <p>Click on nodes to expand/collapse. Use search to find and highlight specific nodes.</p>
      </footer>
    </div>
  );
};

export default LineageTree;
