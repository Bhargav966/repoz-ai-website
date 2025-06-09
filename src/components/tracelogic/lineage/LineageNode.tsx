import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { getNodeColors, NodeColorType } from '@/components/tracelogic/utils/nodeColors';
import NodeCard from './NodeCard';
import ChildrenContainer from './ChildrenContainer';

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
  color?: NodeColorType;
  isRoot?: boolean;
  hasError?: boolean;
  onToggle?: (isExpanded: boolean) => void;
}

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
  const nodePath = useRef<string[]>([name]);
  const colors = getNodeColors(color);
  
  // Handle search term changes
  useEffect(() => {
    if (searchTerm) {
      setIsSearching(true);
      const match = name.toLowerCase().includes(searchTerm.toLowerCase());
      setIsMatch(match);
      
      if (match && onMatchFound) {
        onMatchFound(nodePath.current);
      }
      
      // Only expand if this node or its children match the search
      if (hasChildren) {
        const hasMatchingChild = Object.keys(data).some(key => 
          key.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (match || hasMatchingChild) {
          setIsExpanded(true);
        } else {
          setIsExpanded(false);
        }
      }
    } else {
      setIsSearching(false);
      setIsMatch(false);
      // Collapse all nodes when search is cleared
      setIsExpanded(false);
    }
  }, [searchTerm, name, hasChildren, onMatchFound, data]);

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
        <NodeCard 
          name={name}
          isMatch={isMatch}
          hasChildren={hasChildren}
          childCount={childKeys.length}
          hasError={hasError || false}
          colorScheme={colors}
          onClick={toggleExpand}
        />
      </div>
      
      {hasChildren && isExpanded && (
        <ChildrenContainer
          childKeys={childKeys}
          data={data}
          level={level}
          searchTerm={searchTerm}
          color={color}
          onMatchFound={onMatchFound}
          parentPath={nodePath.current}
        />
      )}
    </div>
  );
};

export default LineageNode;
