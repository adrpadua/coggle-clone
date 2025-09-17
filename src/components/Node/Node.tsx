import React from 'react';
import type { ChangeEvent, MouseEvent as ReactMouseEvent } from 'react';

import { NODE_RADIUS } from '../../constants';
import type { Node as MindMapNode } from '../../types/mindmap.types';

interface NodeProps {
  node: MindMapNode;
  isSelected: boolean;
  isEditing: boolean;
  editText: string;
  animate?: boolean;
  onMouseDown: (event: ReactMouseEvent<SVGEllipseElement>, nodeId: string) => void;
  onChangeEditText: (event: ChangeEvent<HTMLInputElement>) => void;
  onSaveEdit: () => void;
}

const Node: React.FC<NodeProps> = ({
  node,
  isSelected,
  isEditing,
  editText,
  animate,
  onMouseDown,
  onChangeEditText,
  onSaveEdit
}) => {
  const radius = isEditing ? NODE_RADIUS + 20 : NODE_RADIUS;

  return (
    <g
      style={animate
        ? {
            transformOrigin: `${node.x}px ${node.y}px`,
            animation: 'nodePop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) 0.25s both'
          }
        : {}}
    >
      <ellipse
        cx={node.x}
        cy={node.y + 2}
        rx={radius}
        ry={28}
        fill="black"
        opacity="0.08"
        filter="blur(3px)"
      />

      <ellipse
        cx={node.x}
        cy={node.y}
        rx={radius}
        ry={28}
        fill={node.color}
        stroke={isSelected ? '#1e293b' : 'transparent'}
        strokeWidth="2"
        className="cursor-move transition-all duration-200 hover:opacity-95"
        onMouseDown={event => onMouseDown(event, node.id)}
        style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}
      />

      {isEditing ? (
        <foreignObject x={node.x - 70} y={node.y - 15} width="140" height="30">
          <input
            type="text"
            value={editText}
            onChange={onChangeEditText}
            className="w-full px-2 py-1 text-center text-white bg-transparent border-b border-white focus:outline-none"
            autoFocus
            onBlur={onSaveEdit}
          />
        </foreignObject>
      ) : (
        <text
          x={node.x}
          y={node.y}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="white"
          fontSize="13"
          fontWeight="500"
          fontFamily="system-ui, -apple-system, sans-serif"
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          {node.text}
        </text>
      )}
    </g>
  );
};

export default Node;
