import type { Node } from '../types/mindmap.types';

export const drawCurvedPath = (from: Node, to: Node): string => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const tension = 0.4;

  if (Math.abs(dx) > Math.abs(dy)) {
    const cp1x = from.x + dx * tension;
    const cp1y = from.y;
    const cp2x = to.x - dx * tension;
    const cp2y = to.y;
    return `M ${from.x} ${from.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${to.x} ${to.y}`;
  }

  const cp1x = from.x;
  const cp1y = from.y + dy * tension;
  const cp2x = to.x;
  const cp2y = to.y - dy * tension;
  return `M ${from.x} ${from.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${to.x} ${to.y}`;
};

export const getPathLength = (from: Node, to: Node): number => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  return Math.sqrt(dx * dx + dy * dy) * 1.15;
};
