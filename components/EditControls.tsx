import React from 'react';
import { DockContextType } from '../types';

interface EditControlsProps {
  context: DockContextType;
}

export const EditControls: React.FC<EditControlsProps> = ({ context }) => {
  const { scale, setScale, isEditMode } = context;

  if (!isEditMode) return null;

  return (
    <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur border border-black p-2 flex flex-col items-center gap-1 shadow-lg w-48 rounded-none z-50">
      <span className="text-xs font-bold uppercase tracking-wider text-gray-700">Dock Scale: {Math.round(scale * 100)}%</span>
      <input
        type="range"
        min="0.5"
        max="1.5"
        step="0.1"
        value={scale}
        onChange={(e) => setScale(parseFloat(e.target.value))}
        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
      />
      <span className="text-[10px] text-gray-500">Drag icons to reorder</span>
    </div>
  );
};
