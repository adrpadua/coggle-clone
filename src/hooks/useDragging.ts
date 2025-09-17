import { useCallback, useEffect, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';

import { NodeService } from '../services/nodeService';
import type { Node, ViewBox } from '../types/mindmap.types';

interface UseDraggingParams {
  svgRef: React.RefObject<SVGSVGElement>;
  viewBox: ViewBox;
  nodes: Node[];
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
  onSelectNode: (nodeId: string) => void;
}

export const useDragging = ({
  svgRef,
  viewBox,
  nodes,
  setNodes,
  onSelectNode
}: UseDraggingParams) => {
  const [dragging, setDragging] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [dragGroup, setDragGroup] = useState<Set<string>>(new Set());

  const handleNodeMouseDown = useCallback(
    (event: ReactMouseEvent<SVGGraphicsElement>, nodeId: string) => {
      event.stopPropagation();
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) {
        return;
      }

      const scale = viewBox.width / rect.width;
      const node = nodes.find(n => n.id === nodeId);
      if (!node) {
        return;
      }

      setDragging(nodeId);
      setDragOffset({
        x: (event.clientX - rect.left) * scale + viewBox.x - node.x,
        y: (event.clientY - rect.top) * scale + viewBox.y - node.y
      });
      setDragGroup(NodeService.findDescendantIds(nodeId, nodes));
      onSelectNode(nodeId);
    },
    [nodes, onSelectNode, svgRef, viewBox]
  );

  const handleMouseMove = useCallback(
    (event: MouseEvent) => {
      if (!dragging || !svgRef.current) {
        return;
      }

      const rect = svgRef.current.getBoundingClientRect();
      const scale = viewBox.width / rect.width;
      const targetX = (event.clientX - rect.left) * scale + viewBox.x - dragOffset.x;
      const targetY = (event.clientY - rect.top) * scale + viewBox.y - dragOffset.y;

      setNodes(prevNodes => {
        const anchorNode = prevNodes.find(node => node.id === dragging);
        if (!anchorNode) {
          return prevNodes;
        }

        const deltaX = targetX - anchorNode.x;
        const deltaY = targetY - anchorNode.y;

        if (deltaX === 0 && deltaY === 0) {
          return prevNodes;
        }

        return prevNodes.map(node =>
          dragGroup.has(node.id)
            ? {
                ...node,
                x: node.x + deltaX,
                y: node.y + deltaY
              }
            : node
        );
      });
    },
    [dragGroup, dragOffset, dragging, setNodes, svgRef, viewBox]
  );

  const handleMouseUp = useCallback(() => {
    setDragging(null);
    setDragGroup(new Set());
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  return {
    dragging,
    handleNodeMouseDown
  };
};
