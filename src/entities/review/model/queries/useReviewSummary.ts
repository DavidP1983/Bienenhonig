import { useQuery } from '@tanstack/react-query';
import { reviewService } from '../services/review.service';
import { reviewKeys } from './queryKeys';

export const useReviewSummary = () => {
  return useQuery({
    queryKey: reviewKeys.ratingSummary(),
    queryFn: ({ signal }) => reviewService.getReviewSummary(signal),
  });
};
