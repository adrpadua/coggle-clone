import React, { useMemo } from 'react';
import { tokens } from '@fluentui/react-components';
import type { ChangeEvent, MouseEvent as ReactMouseEvent } from 'react';

import { NODE_RADIUS } from '../../constants';
import type { Node as MindMapNode } from '../../types/mindmap.types';

interface NodeProps {
  node: MindMapNode;
  isSelected: boolean;
  isEditing: boolean;
  editText: string;
  animate?: boolean;
  onMouseDown: (event: ReactMouseEvent<SVGGraphicsElement>, nodeId: string) => void;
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
  const width = (isEditing ? NODE_RADIUS + 28 : NODE_RADIUS + 14) * 2;
  const height = isEditing ? 68 : 56;
  const x = node.x - width / 2;
  const y = node.y - height / 2;

  const pillRadius = height / 2;
  const haloFill = useMemo(
    () => `color-mix(in srgb, ${node.color} 25%, transparent)`,
    [node.color]
  );
  const elevationShadow = useMemo(
    () => `drop-shadow(0 8px 16px color-mix(in srgb, ${tokens.colorBrandBackground} 25%, transparent))`,
    []
  );

  return (
    <g
      style={animate
        ? {
            transformOrigin: `${node.x}px ${node.y}px`,
            animation: 'nodePop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) 0.25s both'
          }
        : {}}
    >
      <rect
        x={x}
        y={y + 4}
        width={width}
        height={height}
        rx={pillRadius}
        fill={haloFill}
        style={{ filter: 'blur(16px)' }}
      />

      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={pillRadius}
        fill={node.color}
        stroke={isSelected ? tokens.colorStrokeFocus1 : 'transparent'}
        strokeWidth={isSelected ? 2 : 1}
        className="cursor-move transition-all duration-200"
        onMouseDown={event => onMouseDown(event, node.id)}
        style={{
          filter: elevationShadow,
          transition: 'all 0.2s ease'
        }}
      />

      {isEditing ? (
        <foreignObject x={node.x - width / 2 + 12} y={node.y - 18} width={width - 24} height="36">
          <input
            type="text"
            value={editText}
            onChange={onChangeEditText}
            className="w-full rounded-[12px] border border-transparent bg-transparent px-3 py-1 text-center text-[15px] text-white focus:border-white focus:outline-none"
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
          fill="var(--colorNeutralForegroundOnBrand,#ffffff)"
          fontSize="14"
          fontWeight="600"
          fontFamily="'Segoe UI Variable Text', 'Segoe UI', system-ui, sans-serif"
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          {node.text}
        </text>
      )}
    </g>
  );
};

export default Node;
