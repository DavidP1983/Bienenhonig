export interface Review {
  _id: string;
  productId: string;
  name: string;
  city: string;
  title: string;
  rating: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReviewSummary {
  _id: string;
  averageRating: number;
  reviewCount: number;
}

export type CreateReviewData = Pick<
  Review,
  'name' | 'city' | 'title' | 'rating' | 'comment' | 'productId'
>;

export type ReviewsResponse = {
  reviews: Review[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  averageRating: number;
};
