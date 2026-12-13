import { api } from '@/shared/api/client';
import type {
  CreateReviewData,
  Review,
  ReviewSummary,
  ReviewsResponse,
} from '../model/types/types';

export const reviewApi = {
  getReviewRatingSummary: (signal?: AbortSignal) =>
    api.get<ReviewSummary[]>('/api/reviews/ratings', { signal }),

  getReviewsByProduct: (
    productId: string,
    page = 1,
    limit = 3,
    signal?: AbortSignal
  ) =>
    api.get<ReviewsResponse>(
      `/api/reviews?productId=${encodeURIComponent(productId)}&page=${page}&limit=${limit}`,
      { signal }
    ),

  createReview: (data: CreateReviewData) =>
    api.post<Review>('/api/reviews', data),
};

// encodeURIComponent - in case empty space and special symbols "abc 20" -> %20
