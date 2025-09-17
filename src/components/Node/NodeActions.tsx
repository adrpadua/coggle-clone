import React, { useMemo } from 'react';
import { Button, Card, tokens, Tooltip } from '@fluentui/react-components';
import { AddCircle16Regular, Delete16Regular, Edit16Regular } from '@fluentui/react-icons';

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
}) => {
  const actions = useMemo(
    () => [
      {
        label: 'Add child',
        icon: <AddCircle16Regular />,
        onClick: onAddChild,
        disabled: false,
        tooltip: 'Add a child node (Tab)',
        appearance: 'primary' as const
      },
      {
        label: 'Rename',
        icon: <Edit16Regular />,
        onClick: onEdit,
        disabled: false,
        tooltip: 'Rename this node (Enter)',
        appearance: 'secondary' as const
      },
      {
        label: 'Delete',
        icon: <Delete16Regular />,
        onClick: onDelete,
        disabled: !canDelete,
        tooltip: canDelete ? 'Delete this branch (Delete)' : 'Root node cannot be deleted',
        appearance: 'secondary' as const
      }
    ],
    [canDelete, onAddChild, onDelete, onEdit]
  );

  return (
    <foreignObject
      x={node.x + 56}
      y={node.y - 60}
      width={190}
      height={140}
      style={{ overflow: 'visible' }}
    >
      <Card
        appearance="outline"
        className="flex flex-col shadow-lg"
        style={{
          borderRadius: tokens.borderRadiusLarge,
          backgroundColor: tokens.colorNeutralBackground1,
          pointerEvents: 'auto',
          gap: tokens.spacingVerticalS,
          padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM}`
        }}
        onClick={event => event.stopPropagation()}
        onMouseDown={event => event.stopPropagation()}
      >
        {actions.map(action => (
          <Tooltip key={action.label} relationship="description" content={action.tooltip}>
            <Button
              appearance={action.appearance}
              icon={action.icon}
              onClick={event => {
                event.stopPropagation();
                if (!action.disabled) {
                  action.onClick();
                }
              }}
              onMouseDown={event => event.stopPropagation()}
              size="small"
              disabled={action.disabled}
            >
              {action.label}
            </Button>
          </Tooltip>
        ))}
      </Card>
    </foreignObject>
  );
};

export default NodeActions;
