import React from 'react';
import { Edit2, Plus, Trash2 } from 'lucide-react';

import type { Node as MindMapNode } from '../../types/mindmap.types';

interface NodeActionsProps {
  node: MindMapNode;
  onAddChild: () => void;
  onEdit: () => void;
  onDelete: () => void;
  canDelete: boolean;
}

const NodeActions: React.FC<NodeActionsProps> = ({
  node,
  onAddChild,
  onEdit,
  onDelete,
  canDelete
}) => (
  <g>
    <g
      className="cursor-pointer"
      onClick={event => {
        event.stopPropagation();
        onAddChild();
      }}
    >
      <circle
        cx={node.x + 70}
        cy={node.y}
        r={14}
        fill="#10B981"
        className="hover:opacity-80 transition-opacity"
      />
      <Plus
        size={18}
        color="white"
        x={node.x + 61}
        y={node.y - 9}
        style={{ pointerEvents: 'none' }}
      />
    </g>

    <g
      className="cursor-pointer"
      onClick={event => {
        event.stopPropagation();
        onEdit();
      }}
    >
      <circle
        cx={node.x + 70}
        cy={node.y - 30}
        r={14}
        fill="#3B82F6"
        className="hover:opacity-80 transition-opacity"
      />
      <Edit2
        size={16}
        color="white"
        x={node.x + 62}
        y={node.y - 38}
        style={{ pointerEvents: 'none' }}
      />
    </g>

    {canDelete && (
      <g
        className="cursor-pointer"
        onClick={event => {
          event.stopPropagation();
          onDelete();
        }}
      >
        <circle
          cx={node.x + 70}
          cy={node.y + 30}
          r={14}
          fill="#EF4444"
          className="hover:opacity-80 transition-opacity"
        />
        <Trash2
          size={16}
          color="white"
          x={node.x + 62}
          y={node.y + 22}
          style={{ pointerEvents: 'none' }}
        />
      </g>
    )}
  </g>
);

export default NodeActions;
