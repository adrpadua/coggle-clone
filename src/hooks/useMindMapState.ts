import { useCallback, useEffect, useState } from 'react';

import { COLORS } from '../constants';
import type { Connection, Node } from '../types/mindmap.types';
import { NodeService } from '../services/nodeService';

const STORAGE_KEY = 'mindmap-state';

interface PersistedState {
  nodes: Node[];
  connections: Connection[];
}

const createDefaultState = (): PersistedState => ({
  nodes: [
    {
      id: 'root',
      text: 'Central Idea',
      x: 800,
      y: 450,
      parentId: null,
      color: COLORS[0]
    }
  ],
  connections: []
});

const loadPersistedState = (): PersistedState => {
  if (typeof window === 'undefined') {
    return createDefaultState();
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return createDefaultState();
  }

  try {
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const nodes = Array.isArray(parsed.nodes) && parsed.nodes.length > 0
      ? parsed.nodes.map(node => ({
          ...node,
          color: node.color ?? COLORS[0]
        }))
      : createDefaultState().nodes;

    if (!nodes.some(node => node.id === 'root')) {
      nodes.unshift(createDefaultState().nodes[0]);
    }

    const connections = Array.isArray(parsed.connections)
      ? parsed.connections.map(connection => ({
          ...connection,
          animated: false
        }))
      : createDefaultState().connections;

    return { nodes, connections };
  } catch (error) {
    console.error('Failed to parse mind map state from storage', error);
    return createDefaultState();
  }
};

export const useMindMapState = () => {
  const { nodes: initialNodes, connections: initialConnections } = loadPersistedState();
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [connections, setConnections] = useState<Connection[]>(initialConnections);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [editingNode, setEditingNode] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const payload: PersistedState = {
      nodes,
      connections: connections.map(connection => ({
        ...connection,
        animated: false
      }))
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [connections, nodes]);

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
