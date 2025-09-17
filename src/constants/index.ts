import { tokens } from '@fluentui/react-components';

import type { ViewBox } from '../types/mindmap.types';

export const COLORS = [
  tokens.colorPaletteCornflowerBackground2,
  tokens.colorPaletteLavenderBackground2,
  tokens.colorPaletteGrapeBackground2,
  tokens.colorPalettePumpkinBackground2,
  tokens.colorPaletteSeafoamBackground2,
  tokens.colorPaletteGoldBackground2,
  tokens.colorPaletteMagentaBackground2,
  tokens.colorPaletteTealBackground2
];

export const NODE_RADIUS = 55;
export const ARROW_OFFSET = 8;
export const DEFAULT_DISTANCE = 180;

export const DEFAULT_VIEWBOX: ViewBox = {
  x: 0,
  y: 0,
  width: 1600,
  height: 900
};
