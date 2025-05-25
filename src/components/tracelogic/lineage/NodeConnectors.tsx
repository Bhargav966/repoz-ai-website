
import React from 'react';

const NodeConnectors: React.FC = () => {
  return (
    <>
      <div className="connector-line absolute left-4 top-0 w-0.5 h-full bg-gray-300 z-0"></div>
    </>
  );
};

export const ChildNodeConnector: React.FC = () => {
  return (
    <div className="horizontal-connector absolute left-0 top-5 w-4 h-0.5 bg-gray-300 z-0"></div>
  );
};

export default NodeConnectors;
