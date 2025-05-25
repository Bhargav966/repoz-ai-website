
import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface NodeData {
  [key: string]: Record<string, any>;
}

interface LineageNodeProps {
  name: string;
  data: NodeData;
  level?: number;
  searchTerm?: string;
  expanded?: boolean;
  onMatchFound?: (path: string[]) => void;
  color?: 'blue' | 'purple' | 'red' | 'teal';
  isRoot?: boolean;
  hasError?: boolean;
  onToggle?: (isExpanded: boolean) => void;
}

const getNodeColors = (colorType: string | undefined) => {
  switch (colorType) {
    case 'blue':
      return {
        bg: 'bg-blue-500',
        light: 'bg-blue-100',
        border: 'border-blue-600',
        text: 'text-white',
        line: 'stroke-blue-500'
      };
    case 'purple':
      return {
        bg: 'bg-purple-500',
        light: 'bg-purple-100',
        border: 'border-purple-600',
        text: 'text-white',
        line: 'stroke-purple-500'
      };
    case 'red':
      return {
        bg: 'bg-red-500',
        light: 'bg-red-100',
        border: 'border-red-600',
        text: 'text-white',
        line: 'stroke-red-500'
      };
    case 'teal':
      return {
        bg: 'bg-teal-500',
        light: 'bg-teal-100',
        border: 'border-teal-600',
        text: 'text-white',
        line: 'stroke-teal-500'
      };
    default:
      return {
        bg: 'bg-purple-500',
        light: 'bg-purple-100',
        border: 'border-purple-600',
        text: 'text-white',
        line: 'stroke-purple-500'
      };
  }
};

const LineageNode: React.FC<LineageNodeProps> = ({
  name,
  data,
  level = 0,
  searchTerm = '',
  expanded = false,
  onMatchFound,
  color = 'purple',
  isRoot = false,
  hasError = false,
  onToggle
}) => {
  const [isExpanded, setIsExpanded] = useState(expanded);
  const [isMatch, setIsMatch] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const childKeys = Object.keys(data);
  const hasChildren = childKeys.length > 0;
  const nodeRef = useRef<HTMLDivElement>(null);
  const childrenContainerRef = useRef<HTMLDivElement>(null);
  const nodePath = useRef<string[]>([name]);
  const colors = getNodeColors(color);
  const isLeaf = !hasChildren;
  
  // Handle search term changes
  useEffect(() => {
    if (searchTerm) {
      setIsSearching(true);
      const match = name.toLowerCase().includes(searchTerm.toLowerCase());
      setIsMatch(match);
      
      if (match && onMatchFound) {
        onMatchFound(nodePath.current);
      }
      
      // If searching and has children, expand to show potential matches
      if (hasChildren && searchTerm) {
        setIsExpanded(true);
      }
    } else {
      setIsSearching(false);
      setIsMatch(false);
    }
  }, [searchTerm, name, hasChildren, onMatchFound]);

  // Update node path when parent changes
  useEffect(() => {
    nodePath.current = [name];
  }, [name]);

  const toggleExpand = () => {
    const newExpandedState = !isExpanded;
    setIsExpanded(newExpandedState);
    if (onToggle) {
      onToggle(newExpandedState);
    }
  };

  return (
    <div className="lineage-node-container relative">
      <div 
        ref={nodeRef}
        className={cn(
          'lineage-node',
          'flex items-center space-x-2 my-2 transition-all duration-300',
          isRoot ? 'ml-0' : 'ml-2 md:ml-4',
          isExpanded ? 'expanded' : 'collapsed'
        )}
      >
        <div
          className={cn(
            'node-card',
            'flex items-center h-10 px-3 rounded-lg border shadow-sm',
            colors.light,
            colors.border,
            isMatch ? 'ring-2 ring-yellow-400' : ''
          )}
          onClick={toggleExpand}
        >
          <span className="font-medium text-sm whitespace-nowrap overflow-hidden text-ellipsis max-w-[150px]">
            {name}
          </span>
          {hasChildren && (
            <span className="ml-2 text-xs bg-white/80 text-gray-700 px-2 py-0.5 rounded-full">
              {childKeys.length}
            </span>
          )}
          {hasError && (
            <span className="ml-2 text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
              !
            </span>
          )}
        </div>
      </div>
      
      {hasChildren && isExpanded && (
        <div 
          ref={childrenContainerRef}
          className="children-container relative pl-6 transition-all duration-500 animate-fade-in"
        >
          <div className="connector-line absolute left-4 top-0 w-0.5 h-full bg-gray-300 z-0"></div>
          
          {childKeys.map((key, index) => {
            // Determine color for child nodes
            let childColor: 'blue' | 'purple' | 'red' | 'teal' = 'purple';
            
            if (color === 'blue') childColor = 'purple';
            else if (color === 'purple') childColor = hasError ? 'red' : 'blue';
            else if (color === 'red') childColor = 'teal';
            else childColor = 'red';
            
            return (
              <div key={key} className="child-node relative">
                <div className="horizontal-connector absolute left-0 top-5 w-4 h-0.5 bg-gray-300 z-0"></div>
                <LineageNode
                  name={key}
                  data={data[key]}
                  level={level + 1}
                  searchTerm={searchTerm}
                  color={childColor}
                  onMatchFound={(childPath) => {
                    if (onMatchFound) {
                      onMatchFound([...nodePath.current, ...childPath]);
                    }
                  }}
                  hasError={key.includes("error") || Math.random() < 0.1} // Just for demo
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LineageNode;
