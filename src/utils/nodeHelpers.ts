import { COLORS, DEFAULT_DISTANCE } from '../constants';
import type { Node } from '../types/mindmap.types';

export const generateId = (): string =>
  `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const getRandomColor = (): string =>
  COLORS[Math.floor(Math.random() * COLORS.length)];

export const calculateNodePosition = (
  parent: Node,
  angle: number,
  distance: number = DEFAULT_DISTANCE
): { x: number; y: number } => ({
  x: parent.x + Math.cos(angle) * distance,
  y: parent.y + Math.sin(angle) * distance
});
