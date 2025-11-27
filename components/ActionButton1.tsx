import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { DockContextType } from '../types';
import { useDoubleTap } from '../hooks/useGestures';
import { motion } from 'framer-motion';

interface ActionButton1Props {
  context: DockContextType;
}

export const ActionButton1: React.FC<ActionButton1Props> = ({ context }) => {
  const { isExpanded, toggleExpanded, toggleOrientation } = context;
  const [isPulsing, setIsPulsing] = useState(false);

  const handleInteraction = useDoubleTap({
    onSingleTap: () => {
      toggleExpanded();
    },
    onDoubleTap: () => {
      setIsPulsing(true);
      setTimeout(() => setIsPulsing(false), 300);
      toggleOrientation();
    },
  });

  return (
    <div
      onClick={handleInteraction}
      className="relative w-11 h-11 flex items-center justify-center cursor-pointer z-10"
      title="Single Tap: Expand/Collapse | Double Tap: Rotate"
    >
       <motion.div
        animate={isPulsing ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-11 h-11 flex items-center justify-center"
      >
        <div className="w-6 h-6 bg-dock-iconBg flex items-center justify-center rounded-sm">
             <Menu size={16} color="#333" />
        </div>
      </motion.div>
    </div>
  );
};
