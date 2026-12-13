import { api } from '@/shared/api/client';
import type { Product } from '../model/types';

export const productApi = {
  getProducts: (signal?: AbortSignal) =>
    api.get<Product[]>('/api/products', { signal }),

  getProductById: (id: string, size?: string, signal?: AbortSignal) =>
    api.get<Product>(
      `/api/products/${id}${size ? `?size=${encodeURIComponent(size)}` : ''}`,
      {
        signal,
      }
    ),

  getRelatedProducts: (id: string, limit = 3, signal?: AbortSignal) =>
    api.get<Product[]>(`/api/products/${id}/related?limit=${limit}`, {
      signal,
    }),

  getBestSellerProductIds: (signal?: AbortSignal) =>
    api.get<string[]>('/api/products/best-sellers', { signal }),
};
