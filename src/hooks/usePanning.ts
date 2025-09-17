import { useCallback, useEffect, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';

import { DEFAULT_VIEWBOX } from '../constants';
import type { ViewBox } from '../types/mindmap.types';

interface UsePanningParams {
  svgRef: React.RefObject<SVGSVGElement>;
  onDeselect?: () => void;
}

const VIEWBOX_STORAGE_KEY = 'mindmap-viewbox';

const loadInitialViewBox = (): ViewBox => {
  if (typeof window === 'undefined') {
    return DEFAULT_VIEWBOX;
  }

  const raw = window.localStorage.getItem(VIEWBOX_STORAGE_KEY);
  if (!raw) {
    return DEFAULT_VIEWBOX;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<ViewBox>;
    if (
      typeof parsed.x === 'number' &&
      typeof parsed.y === 'number' &&
      typeof parsed.width === 'number' &&
      typeof parsed.height === 'number'
    ) {
      return parsed as ViewBox;
    }
  } catch (error) {
    console.error('Failed to parse viewBox from storage', error);
  }

  return DEFAULT_VIEWBOX;
};

export const usePanning = ({ svgRef, onDeselect }: UsePanningParams) => {
  const [viewBox, setViewBox] = useState<ViewBox>(loadInitialViewBox);
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const handleCanvasMouseDown = useCallback(
    (event: ReactMouseEvent<SVGSVGElement>) => {
      const target = event.target as Element;
      if (target === svgRef.current || target.tagName === 'rect') {
        setIsPanning(true);
        setPanStart({ x: event.clientX, y: event.clientY });
        onDeselect?.();
      }
    },
    [onDeselect, svgRef]
  );

  const handleMouseMove = useCallback(
    (event: MouseEvent) => {
      if (!isPanning) {
        return;
      }

      const dx = (panStart.x - event.clientX) * 2;
      const dy = (panStart.y - event.clientY) * 2;

      setViewBox(prev => ({
        ...prev,
        x: prev.x + dx,
        y: prev.y + dy
      }));

      setPanStart({ x: event.clientX, y: event.clientY });
    },
    [isPanning, panStart]
  );

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  const handleWheel = useCallback(
    (event: WheelEvent) => {
      event.preventDefault();
      if (!svgRef.current) {
        return;
      }

      const rect = svgRef.current.getBoundingClientRect();
      const scale = viewBox.width / rect.width;
      const mouseX = (event.clientX - rect.left) * scale + viewBox.x;
      const mouseY = (event.clientY - rect.top) * scale + viewBox.y;
      const zoomFactor = event.deltaY > 0 ? 1.1 : 0.9;
      const newWidth = viewBox.width * zoomFactor;
      const newHeight = viewBox.height * zoomFactor;

      if (newWidth < 400 || newWidth > 4000) {
        return;
      }

      const newX = mouseX - (mouseX - viewBox.x) * zoomFactor;
      const newY = mouseY - (mouseY - viewBox.y) * zoomFactor;

      setViewBox({
        x: newX,
        y: newY,
        width: newWidth,
        height: newHeight
      });
    },
    [svgRef, viewBox]
  );

  const resetView = useCallback(() => {
    setViewBox(DEFAULT_VIEWBOX);
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    const svg = svgRef.current;
    if (svg) {
      svg.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      if (svg) {
        svg.removeEventListener('wheel', handleWheel);
      }
    };
  }, [handleMouseMove, handleMouseUp, handleWheel, svgRef]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(VIEWBOX_STORAGE_KEY, JSON.stringify(viewBox));
  }, [viewBox]);

  return {
    isPanning,
    viewBox,
    setViewBox,
    handleCanvasMouseDown,
    resetView
  };
};
