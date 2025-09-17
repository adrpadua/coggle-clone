import { useEffect } from 'react';

interface UseKeyboardShortcutsParams {
  selectedNode: string | null;
  editingNode: string | null;
  onAddNode: (nodeId: string) => void;
  onDeleteNode: (nodeId: string) => void;
  onStartEditing: (nodeId: string) => void;
  onSaveEdit: () => void;
  onCancelEditing: () => void;
  onResetView: () => void;
}

export const useKeyboardShortcuts = ({
  selectedNode,
  editingNode,
  onAddNode,
  onDeleteNode,
  onStartEditing,
  onSaveEdit,
  onCancelEditing,
  onResetView
}: UseKeyboardShortcutsParams) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (editingNode) {
        if (event.key === 'Enter') {
          onSaveEdit();
        } else if (event.key === 'Escape') {
          onCancelEditing();
        }
        return;
      }

      if (selectedNode) {
        if (event.key === 'Tab') {
          event.preventDefault();
          onAddNode(selectedNode);
        } else if (event.key === 'Delete' || event.key === 'Backspace') {
          onDeleteNode(selectedNode);
        } else if (event.key === 'Enter') {
          onStartEditing(selectedNode);
        }
      }

      if (!editingNode && event.key === ' ') {
        event.preventDefault();
        onResetView();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    editingNode,
    onAddNode,
    onCancelEditing,
    onDeleteNode,
    onResetView,
    onSaveEdit,
    onStartEditing,
    selectedNode
  ]);
};
