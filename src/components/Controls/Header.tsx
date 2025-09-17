import React from 'react';
import { Move } from 'lucide-react';

const Header: React.FC = () => (
  <div className="absolute top-0 left-0 right-0 bg-white shadow-sm z-10 px-6 py-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold text-slate-800">Mind Map</h1>
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Move size={16} />
          <span>Click & drag to pan • Scroll to zoom • Space to reset view</span>
        </div>
      </div>
      <div className="text-sm text-slate-600">
        <span className="font-medium">Node:</span> Tab = Add | Enter = Edit | Delete = Remove
      </div>
    </div>
  </div>
);

export default Header;
