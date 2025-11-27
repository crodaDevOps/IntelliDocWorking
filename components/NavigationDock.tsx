import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DockContextType, DockState, NavIconData } from '../types';
import { DockContainer } from './DockContainer';
import { ActionButton1 } from './ActionButton1';
import { ActionButton2 } from './ActionButton2';
import { IconStack } from './IconStack';
import { EditControls } from './EditControls';

interface NavigationDockProps {
  initialIcons: NavIconData[];
}

export const NavigationDock: React.FC<NavigationDockProps> = ({ initialIcons }) => {
  const [state, setState] = useState<DockState>({
    isExpanded: false,
    orientation: 'vertical',
    isEditMode: false,
    scale: 1,
    icons: initialIcons,
    ab2Opacity: 0.5,
  });

  const dockRef = useRef<HTMLDivElement>(null);

  // Context Actions
  const toggleExpanded = () => {
    if (state.isEditMode) return; // Disable expand toggle in edit mode
    setState(prev => ({ ...prev, isExpanded: !prev.isExpanded }));
  };

  const toggleOrientation = () => {
    setState(prev => ({ 
      ...prev, 
      orientation: prev.orientation === 'vertical' ? 'horizontal' : 'vertical' 
    }));
  };

  const setEditMode = (isEditMode: boolean) => {
    setState(prev => ({ 
      ...prev, 
      isEditMode,
      isExpanded: isEditMode ? true : prev.isExpanded, // Auto expand in edit mode
      ab2Opacity: isEditMode ? 1.0 : 0.5
    }));
  };

  const setScale = (scale: number) => {
    setState(prev => ({ ...prev, scale }));
  };

  const setIcons = (icons: NavIconData[]) => {
    setState(prev => ({ ...prev, icons }));
  };

  const setAb2Opacity = (opacity: number) => {
    setState(prev => ({ ...prev, ab2Opacity: opacity }));
  };

  const exitEditMode = () => {
    setEditMode(false);
    // Auto save happens here implicitly as state is updated
  };

  // Click outside to exit edit mode
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (state.isEditMode && dockRef.current && !dockRef.current.contains(event.target as Node)) {
        exitEditMode();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [state.isEditMode]);

  const context: DockContextType = {
    ...state,
    toggleExpanded,
    toggleOrientation,
    setEditMode,
    setScale,
    setIcons,
    setAb2Opacity,
    exitEditMode,
  };

  // Animation Variants
  const containerVariants = {
    vertical: { 
        width: 'auto',
        height: 'auto',
        flexDirection: 'column' as const,
        transition: { duration: 0.4, ease: 'easeInOut' } 
    },
    horizontal: { 
        width: 'auto',
        height: 'auto',
        flexDirection: 'row' as const,
        transition: { duration: 0.4, ease: 'easeInOut' }
    },
  };

  return (
    <div 
        className="fixed inset-0 pointer-events-none flex items-center justify-center z-50"
    >
      {/* Container wrapper for scaling and positioning */}
      <div 
        ref={dockRef}
        className="pointer-events-auto relative"
        style={{ 
            transform: `scale(${state.scale})`,
            transformOrigin: 'center center',
            transition: 'transform 0.2s ease-out'
        }}
      >
        <EditControls context={context} />
        
        <motion.div
            variants={containerVariants}
            animate={state.orientation}
            className={`
                relative
                flex
                bg-dock-bg
                backdrop-blur-sm
                border border-dock-border
                rounded-none
                p-2
                shadow-2xl
            `}
        >
            <ActionButton1 context={context} />
            <IconStack context={context} />
            <ActionButton2 context={context} />
        </motion.div>
      </div>
    </div>
  );
};
