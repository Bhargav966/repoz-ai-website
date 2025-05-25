
import React from 'react';
import LineageNode from './LineageNode';
import NodeConnectors, { ChildNodeConnector } from './NodeConnectors';

interface ChildrenContainerProps {
  childKeys: string[];
  data: Record<string, any>;
  level: number;
  searchTerm?: string;
  color: 'blue' | 'purple' | 'red' | 'teal';
  onMatchFound?: (childPath: string[]) => void;
  parentPath: string[];
}

const ChildrenContainer: React.FC<ChildrenContainerProps> = ({
  childKeys,
  data,
  level,
  searchTerm,
  color,
  onMatchFound,
  parentPath
}) => {
  if (childKeys.length === 0) return null;

  return (
    <div className="children-container relative pl-6 transition-all duration-500 animate-fade-in">
      <NodeConnectors />
      
      {childKeys.map((key) => {
        // Determine color for child nodes
        let childColor: 'blue' | 'purple' | 'red' | 'teal' = 'purple';
        
        if (color === 'blue') childColor = 'purple';
        else if (color === 'purple') childColor = Math.random() < 0.1 ? 'red' : 'blue';
        else if (color === 'red') childColor = 'teal';
        else childColor = 'red';
        
        return (
          <div key={key} className="child-node relative">
            <ChildNodeConnector />
            <LineageNode
              name={key}
              data={data[key]}
              level={level + 1}
              searchTerm={searchTerm}
              color={childColor}
              onMatchFound={(childPath) => {
                if (onMatchFound) {
                  onMatchFound([...parentPath, ...childPath]);
                }
              }}
              hasError={key.includes("error") || Math.random() < 0.1} // Just for demo
            />
          </div>
        );
      })}
    </div>
  );
};

export default ChildrenContainer;
