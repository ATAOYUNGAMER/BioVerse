import React from 'react';
import type { CellModelId } from '../data/flagshipLabsData';
import { Cell3DLab } from './labs/Cell3DLab';

interface Cell3DViewerProps {
  lang: string;
  isDark: boolean;
  initialCellId?: CellModelId;
}

export const Cell3DViewer: React.FC<Cell3DViewerProps> = ({ lang, isDark, initialCellId = 'animal' }) => {
  return <Cell3DLab lang={lang} isDark={isDark} initialCellId={initialCellId} />;
};
