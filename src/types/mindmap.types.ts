export interface Node {
  id: string;
  text: string;
  x: number;
  y: number;
  parentId: string | null;
  color: string;
  collapsed?: boolean;
}

export interface Connection {
  from: string;
  to: string;
  animated?: boolean;
}

export interface ViewBox {
  x: number;
  y: number;
  width: number;
  height: number;
}
