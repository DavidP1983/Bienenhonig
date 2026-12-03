import { matchHoneyGuideProducts } from '@/entities/product/lib';
import type { Product } from '@/entities/product/model/types';
import { useHoneyGuideStore } from '@/features/product-filters/model/guide.store';
import { useMemo } from 'react';

export const useHoneyGuideRecommendation = (data: Product[] | undefined) => {
  const attributes = useHoneyGuideStore((state) => state.attributes);
  const recommendedProducts = useMemo(() => {
    if (!data || !attributes) return [];

    return matchHoneyGuideProducts(data, attributes);
  }, [data, attributes]);

  const isHoneyGuideActive = attributes !== null;

  return {
    recommendedProducts,
    isHoneyGuideActive,
  };
};
