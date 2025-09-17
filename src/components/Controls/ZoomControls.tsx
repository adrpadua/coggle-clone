import React from 'react';
import { Minus, Plus } from 'lucide-react';

import type { ViewBox } from '../../types/mindmap.types';

interface ZoomControlsProps {
  viewBox: ViewBox;
  setViewBox: React.Dispatch<React.SetStateAction<ViewBox>>;
  onReset: () => void;
}

const ZoomControls: React.FC<ZoomControlsProps> = ({ viewBox, setViewBox, onReset }) => (
  <div className="absolute bottom-6 right-6 flex flex-col gap-2">
    <button
      onClick={() =>
        setViewBox(prev => ({
          ...prev,
          width: prev.width * 0.9,
          height: prev.height * 0.9
        }))
      }
      className="bg-white rounded-lg p-2 shadow-lg hover:bg-slate-50 transition-colors"
    >
      <Plus size={20} className="text-slate-700" />
    </button>
    <button
      onClick={onReset}
      className="bg-white rounded-lg p-2 shadow-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700"
    >
      Reset
    </button>
    <button
      onClick={() =>
        setViewBox(prev => ({
          ...prev,
          width: prev.width * 1.1,
          height: prev.height * 1.1
        }))
      }
      className="bg-white rounded-lg p-2 shadow-lg hover:bg-slate-50 transition-colors"
    >
      <Minus size={20} className="text-slate-700" />
    </button>
  </div>
);

export default ZoomControls;
