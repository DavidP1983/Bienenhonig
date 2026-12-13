'use client';
import { useQuery } from '@tanstack/react-query';
import { wishListService } from '../services/wishList.service';
import { wishlistKeys } from './queryKeys';

export const useWishlistProducts = (productIds: string[], enabled = true) => {
  return useQuery({
    queryKey: wishlistKeys.products(productIds),
    queryFn: ({ signal }) =>
      wishListService.getProductsByIds(productIds, signal),
    enabled: productIds.length > 0 && enabled,
  });
};
