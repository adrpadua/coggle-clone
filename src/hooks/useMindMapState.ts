import { useCallback, useState } from 'react';

import { COLORS } from '../constants';
import type { Connection, Node } from '../types/mindmap.types';
import { NodeService } from '../services/nodeService';

export const useMindMapState = () => {
  const [nodes, setNodes] = useState<Node[]>([
    { id: 'root', text: 'Central Idea', x: 800, y: 450, parentId: null, color: COLORS[0] }
  ]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [editingNode, setEditingNode] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const addNode = useCallback((parentId: string) => {
    let createdNode: Node | null = null;

    setNodes(prevNodes => {
      const parent = prevNodes.find(n => n.id === parentId);
      if (!parent) {
        return prevNodes;
      }

      const siblings = prevNodes.filter(n => n.parentId === parentId);
      createdNode = NodeService.createChildNode(parent, siblings);
      return [...prevNodes, createdNode];
    });

    if (!createdNode) {
      return;
    }

    const { id: newNodeId, text: defaultText } = createdNode;

    setConnections(prevConnections => [
      ...prevConnections,
      { from: parentId, to: newNodeId, animated: true }
    ]);

    setEditingNode(newNodeId);
    setEditText(defaultText);

    setTimeout(() => {
      setConnections(prevConnections =>
        prevConnections.map(conn =>
          conn.from === parentId && conn.to === newNodeId
            ? { ...conn, animated: false }
            : conn
        )
      );
    }, 500);
  }, []);

  const deleteNode = useCallback((nodeId: string) => {
    if (nodeId === 'root') {
      return;
    }

    let nodesToDelete: Set<string> | null = null;

    setNodes(prevNodes => {
      nodesToDelete = NodeService.findDescendantIds(nodeId, prevNodes);
      return prevNodes.filter(node => !nodesToDelete!.has(node.id));
    });

    if (!nodesToDelete) {
      return;
    }

    setConnections(prevConnections =>
      prevConnections.filter(
        connection =>
          !nodesToDelete!.has(connection.from) && !nodesToDelete!.has(connection.to)
      )
    );

    setSelectedNode(null);
  }, []);

  const startEditing = useCallback((nodeId: string) => {
    const node = nodes.find(n => n.id === nodeId);
    if (!node) {
      return;
    }

    setEditingNode(nodeId);
    setEditText(node.text);
  }, [nodes]);

  const saveEdit = useCallback(() => {
    if (!editingNode || !editText.trim()) {
      setEditingNode(null);
      setEditText('');
      return;
    }

    setNodes(prevNodes =>
      prevNodes.map(node =>
        node.id === editingNode ? { ...node, text: editText.trim() } : node
      )
    );

    setEditingNode(null);
    setEditText('');
  }, [editText, editingNode]);

  const cancelEditing = useCallback(() => {
    setEditingNode(null);
    setEditText('');
  }, []);

  return {
    nodes,
    connections,
    selectedNode,
    editingNode,
    editText,
    addNode,
    deleteNode,
    startEditing,
    saveEdit,
    cancelEditing,
    setNodes,
    setConnections,
    setSelectedNode,
    setEditText
  };
};
