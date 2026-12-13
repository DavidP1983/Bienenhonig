import type { HoneyGuideAttributes } from '@/entities/product';
import type { ReviewSummary } from '@/entities/review';

export type ReviewSummeryProps = {
  reviewSummary: ReviewSummary[] | undefined;
  isPendingReview: boolean;
  isErrorReview: boolean;
};

export type QueryProps = {
  isPending: boolean;
  isError: boolean;
  error: Error | null;
  onRetry?: () => void;
};

export type HoneyGuideProps = {
  isHoneyGuideActive: boolean;
  honeyGuideAttributes: HoneyGuideAttributes | undefined;
};
