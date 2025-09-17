import React from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';

import type { ViewBox } from '../../types/mindmap.types';

interface SvgCanvasProps {
  svgRef: React.RefObject<SVGSVGElement>;
  viewBox: ViewBox;
  isDragging: boolean;
  isPanning: boolean;
  onMouseDown: (event: ReactMouseEvent<SVGSVGElement>) => void;
  definitions?: React.ReactNode;
  children: React.ReactNode;
}

const SvgCanvas: React.FC<SvgCanvasProps> = ({
  svgRef,
  viewBox,
  isDragging,
  isPanning,
  onMouseDown,
  definitions,
  children
}) => (
  <svg
    ref={svgRef}
    className="absolute inset-0 w-full h-full"
    style={{
      cursor: isDragging || isPanning ? 'grabbing' : 'grab',
      shapeRendering: 'geometricPrecision'
    }}
    viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}
    onMouseDown={onMouseDown}
  >
    {definitions}

    <rect
      x={viewBox.x - 1000}
      y={viewBox.y - 1000}
      width={viewBox.width + 2000}
      height={viewBox.height + 2000}
      fill="transparent"
    />

    <rect
      x={viewBox.x - 1000}
      y={viewBox.y - 1000}
      width={viewBox.width + 2000}
      height={viewBox.height + 2000}
      fill="url(#grid)"
    />

    {children}
  </svg>
);

export default SvgCanvas;
