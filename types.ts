import { ReactNode } from 'react';

export interface NavIconData {
  id: string;
  icon: ReactNode;
  label?: string;
  color: string;
  onClick?: () => void;
  isDisabled?: boolean;
}

export type Orientation = 'vertical' | 'horizontal';

export interface DockState {
  isExpanded: boolean;
  orientation: Orientation;
  isEditMode: boolean;
  scale: number;
  icons: NavIconData[];
  ab2Opacity: number;
}

export interface DockContextType extends DockState {
  toggleExpanded: () => void;
  toggleOrientation: () => void;
  setEditMode: (isEditMode: boolean) => void;
  setScale: (scale: number) => void;
  setIcons: (icons: NavIconData[]) => void;
  setAb2Opacity: (opacity: number) => void;
  exitEditMode: () => void;
}
