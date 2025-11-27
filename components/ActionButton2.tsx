import React from 'react';
import { DockContextType } from '../types';
import { useDoubleTap, useLongPress } from '../hooks/useGestures';

interface ActionButton2Props {
  context: DockContextType;
}

export const ActionButton2: React.FC<ActionButton2Props> = ({ context }) => {
  const { orientation, setEditMode, ab2Opacity, setAb2Opacity, isEditMode, exitEditMode } = context;

  // AB2 Visuals
  // Small solid Grey circle
  // Position: Outside the container, next to the last icon (Person/Profile)

  const handleDoubleTap = useDoubleTap({
      onDoubleTap: () => {
          if (isEditMode) return;
          setAb2Opacity(1.0);
      },
      onSingleTap: () => {
          if (isEditMode) {
              exitEditMode();
          }
      }
  });

  const longPressGestures = useLongPress({
    onLongPress: () => {
        if (!isEditMode) {
             setEditMode(true);
        }
    },
    delay: 2000,
  });

  // Combine handlers
  const handleInteraction = (e: React.MouseEvent | React.TouchEvent) => {
      handleDoubleTap(e);
      
      if (!isEditMode) {
        if (e.type === 'mousedown') longPressGestures.onMouseDown(e as React.MouseEvent);
        if (e.type === 'touchstart') longPressGestures.onTouchStart(e as React.TouchEvent);
      }
  };
  
  const handleRelease = (e: React.MouseEvent | React.TouchEvent) => {
       if (!isEditMode) {
        if (e.type === 'mouseup' || e.type === 'mouseleave') longPressGestures.onMouseUp();
        if (e.type === 'touchend') longPressGestures.onTouchEnd();
      }
  }

  // Position Styles
  // Vertical: Underneath the container (last icon) -> Centered horizontally on bottom edge
  // Horizontal: To the right of the container (last icon) -> Centered vertically on right edge
  // Using -bottom-5 / -right-5 to place it clearly outside
  
  const positionClass = orientation === 'vertical' 
    ? 'left-1/2 -bottom-5 -translate-x-1/2' 
    : 'top-1/2 -right-5 -translate-y-1/2';

  return (
    <div
      className={`absolute ${positionClass} z-20 transition-opacity duration-200 p-2 flex items-center justify-center`}
      style={{ opacity: isEditMode ? 1 : ab2Opacity }}
      onMouseDown={handleInteraction}
      onTouchStart={handleInteraction}
      onMouseUp={handleRelease}
      onMouseLeave={handleRelease}
      onTouchEnd={handleRelease}
    >
      <div 
        className={`
            w-3 h-3 
            bg-[#808080] 
            rounded-full
            cursor-pointer
            ${isEditMode ? 'ring-2 ring-blue-400 scale-125' : ''}
            shadow-sm
        `}
        title={isEditMode ? "Exit Edit Mode" : "Double Tap: Wake | Hold 2s: Edit Mode"}
      />
    </div>
  );
};