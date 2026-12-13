import type { ViewMode } from '@/shared/types/types';
import { useEffect, useState } from 'react';

export const useProductViewMode = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  useEffect(() => {
    const savedMode = localStorage.getItem('products-view-mode');

    if (savedMode === 'grid' || savedMode === 'list') {
      setViewMode(savedMode);
    }
  }, []);

  const handleViewModeChange = (mode: ViewMode) => {
    setViewMode(mode);
    localStorage.setItem('products-view-mode', mode);
  };

  return { viewMode, handleViewModeChange };
};
