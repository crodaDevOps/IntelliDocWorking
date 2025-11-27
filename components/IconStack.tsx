import React from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, horizontalListSortingStrategy } from '@dnd-kit/sortable';
import { NavIcon } from './NavIcon';
import { DockContextType } from '../types';
import { AnimatePresence, motion } from 'framer-motion';

interface IconStackProps {
  context: DockContextType;
}

export const IconStack: React.FC<IconStackProps> = ({ context }) => {
  const { icons, isExpanded, orientation, isEditMode, setIcons } = context;

  const sensors = useSensors(
    useSensor(PointerSensor, {
        activationConstraint: {
            distance: 8, // Prevent accidental drags
        }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = icons.findIndex((item) => item.id === active.id);
      const newIndex = icons.findIndex((item) => item.id === over.id);
      setIcons(arrayMove(icons, oldIndex, newIndex));
    }
  };

  const containerVariants = {
    hidden: { 
        opacity: 0, 
        height: 0, 
        width: 0,
        transition: { duration: 0.3, ease: 'easeInOut' }
    },
    visible: { 
        opacity: 1, 
        height: 'auto',
        width: 'auto',
        transition: { duration: 0.3, ease: 'easeInOut', staggerChildren: 0.05 }
    },
  };

  const isVertical = orientation === 'vertical';

  return (
    <DndContext 
      sensors={sensors} 
      collisionDetection={closestCenter} 
      onDragEnd={handleDragEnd}
    >
      <AnimatePresence>
        {(isExpanded || isEditMode) && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={containerVariants}
            className={`
              flex 
              ${isVertical ? 'flex-col' : 'flex-row'} 
              gap-[4px] 
              overflow-hidden
            `}
          >
            <SortableContext 
              items={icons.map(i => i.id)} 
              strategy={isVertical ? verticalListSortingStrategy : horizontalListSortingStrategy}
            >
              {icons.map((icon) => (
                <NavIcon key={icon.id} data={icon} isEditMode={isEditMode} />
              ))}
            </SortableContext>
          </motion.div>
        )}
      </AnimatePresence>
    </DndContext>
  );
};
