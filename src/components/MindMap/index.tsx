import React, { useMemo, useRef } from 'react';
import { tokens } from '@fluentui/react-components';

import { COLORS } from '../../constants';
import { useDragging } from '../../hooks/useDragging';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { useMindMapState } from '../../hooks/useMindMapState';
import { usePanning } from '../../hooks/usePanning';
import type { Node as MindMapNode } from '../../types/mindmap.types';
import type { ThemeMode } from '../../theme';
import ConnectionGroup from '../Connection/ConnectionGroup';
import SvgCanvas from '../Canvas/SvgCanvas';
import SvgDefinitions from '../Canvas/SvgDefinitions';
import Header from '../Controls/Header';
import ZoomControls from '../Controls/ZoomControls';
import Node from '../Node/Node';
import NodeActions from '../Node/NodeActions';

interface MindMapProps {
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
}

const MindMap: React.FC<MindMapProps> = ({ themeMode, onThemeChange }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const {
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
    setSelectedNode,
    setEditText
  } = useMindMapState();

  const { isPanning, viewBox, setViewBox, handleCanvasMouseDown, resetView } = usePanning({
    svgRef,
    onDeselect: () => setSelectedNode(null)
  });

  const { dragging, handleNodeMouseDown } = useDragging({
    svgRef,
    viewBox,
    nodes,
    setNodes,
    onSelectNode: setSelectedNode
  });

  useKeyboardShortcuts({
    selectedNode,
    editingNode,
    onAddNode: addNode,
    onDeleteNode: deleteNode,
    onStartEditing: startEditing,
    onSaveEdit: saveEdit,
    onCancelEditing: cancelEditing,
    onResetView: resetView
  });

  const selectedNodeData = useMemo(
    () => nodes.find(node => node.id === selectedNode) ?? null,
    [nodes, selectedNode]
  );

  const sortedNodes = useMemo(() => {
    if (nodes.length === 0) {
      return [] as MindMapNode[];
    }

    const nodeIndex = new Map<string, MindMapNode>();
    nodes.forEach(node => nodeIndex.set(node.id, node));

    const depthMap = new Map<string, number>();
    const getDepth = (node: MindMapNode): number => {
      const cached = depthMap.get(node.id);
      if (cached !== undefined) {
        return cached;
      }

      if (!node.parentId) {
        depthMap.set(node.id, 0);
        return 0;
      }

      const parent = nodeIndex.get(node.parentId);
      if (!parent) {
        depthMap.set(node.id, 0);
        return 0;
      }

      const depth = getDepth(parent) + 1;
      depthMap.set(node.id, depth);
      return depth;
    };

    return [...nodes].sort((a, b) => {
      const depthDiff = getDepth(b) - getDepth(a);
      if (depthDiff !== 0) {
        return depthDiff;
      }
      return 0;
    });
  }, [nodes]);

  const nodeAnimations = useMemo(() => {
    const animatedNodes = new Set<string>();
    connections.forEach(connection => {
      if (connection.animated) {
        animatedNodes.add(connection.to);
      }
    });
    return animatedNodes;
  }, [connections]);

  const isDarkMode = themeMode === 'dark';
  const backgroundGradient = isDarkMode
    ? `linear-gradient(180deg, ${tokens.colorNeutralBackground3} 0%, ${tokens.colorNeutralBackground1} 100%)`
    : `linear-gradient(180deg, ${tokens.colorNeutralBackground2} 0%, ${tokens.colorNeutralBackground1} 100%)`;

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
      style={{ background: backgroundGradient, transition: 'background 0.3s ease' }}
    >
      <Header
        selectedNodeLabel={selectedNodeData?.text}
        hasSelection={Boolean(selectedNode)}
        canDeleteSelection={Boolean(selectedNode && selectedNode !== 'root')}
        onAddNode={() => addNode(selectedNode ?? 'root')}
        onEditNode={() => selectedNode && startEditing(selectedNode)}
        onDeleteNode={() => selectedNode && selectedNode !== 'root' && deleteNode(selectedNode)}
        onResetView={resetView}
        themeMode={themeMode}
        onThemeChange={onThemeChange}
      />

      <SvgCanvas
        svgRef={svgRef}
        viewBox={viewBox}
        isDragging={Boolean(dragging)}
        isPanning={isPanning}
        onMouseDown={handleCanvasMouseDown}
        themeMode={themeMode}
        definitions={<SvgDefinitions colors={COLORS} />}
      >
        <ConnectionGroup nodes={nodes} connections={connections} />

        <g>
          {sortedNodes.map((node: MindMapNode) => (
            <g key={node.id}>
              <Node
                node={node}
                isSelected={selectedNode === node.id}
                isEditing={editingNode === node.id}
                editText={editText}
                animate={nodeAnimations.has(node.id)}
                onMouseDown={handleNodeMouseDown}
                onChangeEditText={event => setEditText(event.target.value)}
                onSaveEdit={saveEdit}
              />

              {selectedNode === node.id && !editingNode && (
                <NodeActions
                  node={node}
                  onAddChild={() => addNode(node.id)}
                  onEdit={() => startEditing(node.id)}
                  onDelete={() => deleteNode(node.id)}
                  canDelete={node.id !== 'root'}
                />
              )}
            </g>
          ))}
        </g>
      </SvgCanvas>

      <ZoomControls viewBox={viewBox} setViewBox={setViewBox} onReset={resetView} />
    </div>
  );
};

export default MindMap;
