import React, { useMemo } from 'react';

import type { Connection as MindMapConnection, Node as MindMapNode } from '../../types/mindmap.types';
import { drawCurvedPath, getPathLength } from '../../utils/pathCalculations';

interface ConnectionProps {
  connection: MindMapConnection;
  from: MindMapNode;
  to: MindMapNode;
}

const Connection: React.FC<ConnectionProps> = ({ connection, from, to }) => {
  const pathData = useMemo(() => drawCurvedPath(from, to), [from, to]);
  const pathLength = useMemo(() => getPathLength(from, to), [from, to]);
  const markerEnd = useMemo(
    () => `url(#arrow-${to.color.replace('#', '')})`,
    [to.color]
  );

  return (
    <path
      d={pathData}
      fill="none"
      stroke={to.color}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={connection.animated ? 0 : 0.7}
      className={connection.animated ? 'path-animated' : ''}
      strokeDasharray={connection.animated ? pathLength : undefined}
      strokeDashoffset={connection.animated ? pathLength : undefined}
      pathLength={connection.animated ? pathLength : undefined}
      markerEnd={markerEnd}
      style={
        connection.animated
          ? undefined
          : {
              filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))'
            }
      }
    />
  );
};

export default Connection;
