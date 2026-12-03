import { HoneyGuideAttributes } from '@/entities/product/model/types';
import { create } from 'zustand';

interface HoneyGuideState {
  isOpen: boolean;
  attributes: HoneyGuideAttributes | null;

  open: () => void;
  close: () => void;
  find: (attributes: HoneyGuideAttributes) => void;
  reset: () => void;
}

export const useHoneyGuideStore = create<HoneyGuideState>((set) => ({
  isOpen: false,
  attributes: null,

  open: () => set({ isOpen: true }),

  close: () => set({ isOpen: false }),

  find: (attributes) =>
    set({
      attributes,
      isOpen: false,
    }),

  reset: () =>
    set({
      attributes: null,
      isOpen: false,
    }),
}));
