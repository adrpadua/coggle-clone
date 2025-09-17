import { useCallback, useEffect, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';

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

      setNodes(prevNodes =>
        prevNodes.map(node =>
          node.id === dragging
            ? {
                ...node,
                x: (event.clientX - rect.left) * scale + viewBox.x - dragOffset.x,
                y: (event.clientY - rect.top) * scale + viewBox.y - dragOffset.y
              }
            : node
        )
      );
    },
    [dragOffset, dragging, setNodes, svgRef, viewBox]
  );

  const handleMouseUp = useCallback(() => {
    setDragging(null);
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
