import { DEFAULT_DISTANCE } from '../constants';
import type { Node } from '../types/mindmap.types';
import { calculateNodePosition, generateId, getRandomColor } from '../utils/nodeHelpers';

export class NodeService {
  static calculateChildAngle(siblings: Node[]): number {
    if (siblings.length === 0) {
      return Math.random() > 0.5 ? Math.PI * 0.25 : Math.PI * -0.25;
    }

    const baseAngle = Math.PI / 3;
    let angle = -baseAngle / 2 + (baseAngle / (siblings.length + 1)) * (siblings.length + 1);
    angle += (Math.random() - 0.5) * 0.3;
    return angle;
  }

  static createChildNode(parent: Node, siblings: Node[], distance: number = DEFAULT_DISTANCE): Node {
    const angle = this.calculateChildAngle(siblings);
    const { x, y } = calculateNodePosition(parent, angle, distance);

    return {
      id: generateId(),
      text: 'New Idea',
      x,
      y,
      parentId: parent.id,
      color: getRandomColor()
    };
  }

  static findDescendantIds(nodeId: string, nodes: Node[]): Set<string> {
    const toDelete = new Set<string>();

    const traverse = (id: string) => {
      toDelete.add(id);
      nodes.forEach(node => {
        if (node.parentId === id) {
          traverse(node.id);
        }
      });
    };

    traverse(nodeId);
    return toDelete;
  }
}
