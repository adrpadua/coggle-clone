import React from 'react';

import type { Connection as MindMapConnection, Node as MindMapNode } from '../../types/mindmap.types';
import Connection from './Connection';

interface ConnectionGroupProps {
  nodes: MindMapNode[];
  connections: MindMapConnection[];
}

const ConnectionGroup: React.FC<ConnectionGroupProps> = ({ nodes, connections }) => (
  <g>
    {connections.map(connection => {
      const fromNode = nodes.find(node => node.id === connection.from);
      const toNode = nodes.find(node => node.id === connection.to);

      if (!fromNode || !toNode) {
        return null;
      }

      return (
        <Connection
          key={`${connection.from}-${connection.to}`}
          connection={connection}
          from={fromNode}
          to={toNode}
        />
      );
    })}
  </g>
);

export default ConnectionGroup;
