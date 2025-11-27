import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { NavIconData } from '../types';

interface NavIconProps {
  data: NavIconData;
  isEditMode: boolean;
}

export const NavIcon: React.FC<NavIconProps> = ({ data, isEditMode }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: data.id,
    disabled: !isEditMode,
  });

  const style = {
    transform: CSS.Transform.toString(transform ? { ...transform, scaleX: 1.1, scaleY: 1.1 } : null),
    transition: transition || 'transform 200ms ease',
    zIndex: isDragging ? 999 : 'auto',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        relative flex items-center justify-center
        w-11 h-11  /* 44px touch target */
        cursor-pointer
        select-none
        ${isEditMode && isDragging ? 'opacity-80 scale-110 z-50' : ''}
        ${isEditMode ? 'touch-none' : ''}
      `}
      onClick={!isEditMode && !data.isDisabled ? data.onClick : undefined}
    >
      <div
        className={`
          w-6 h-6 flex items-center justify-center rounded-sm
          transition-colors duration-200
          ${data.isDisabled ? 'opacity-50 grayscale' : ''}
          ${isEditMode ? 'ring-2 ring-blue-500 ring-offset-1' : ''}
        `}
        style={{ backgroundColor: data.color }}
      >
        {data.icon}
      </div>
      
      {/* Label (Optional) - Positioned based on design, simplified here for cleanliness */}
      {data.label && (
        <span className="absolute left-full ml-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
          {data.label}
        </span>
      )}
    </div>
  );
};
