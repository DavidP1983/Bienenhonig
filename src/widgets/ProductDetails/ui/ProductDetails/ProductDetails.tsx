'use client';
import { useProductById } from '@/entities/product';
import { useReviewsByProduct } from '@/entities/review';
import { Breadcrumbs } from '@/shared/ui';
import { useEffect, useRef, useState } from 'react';
import { ProductDetailsView } from '../ProductDetailsView';
import { ProductReviews } from '../ProductReviews';

import styles from './ProductDetails.module.scss';

export const ProductDetails = ({ id, size }: { id: string; size?: string }) => {
  const [reviewsPage, setReviewsPage] = useState(1);
  const hasScrolledToReviews = useRef(false);

  const { data, isPending, isError, error, refetch } = useProductById(id, size);

  /*Getting data reviews and Server Pagination*/
  const {
    data: reviews,
    isPending: isReviewsPending,
    isError: isReviewsError,
    error: reviewsError,
  } = useReviewsByProduct(id, reviewsPage);

  /*Для прокрутки страницы к ReviewsSection*/
  useEffect(() => {
    if (hasScrolledToReviews.current) return;
    if (window.location.hash !== '#reviews') return;

    if (isPending || isReviewsPending) return;

    const element = document.getElementById('reviews');

    if (!element) return;

    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });

    hasScrolledToReviews.current = true;
  }, [isPending, isReviewsPending]);

  const handleReviewCreated = () => {
    setReviewsPage(1);
  };

  return (
    <>
      <h1
        className="title"
        id="product-details">
        {data?.title ?? ''}
      </h1>
      <div className={styles.breadcrumb}>
        <Breadcrumbs title={data?.title} />
      </div>
      <ProductDetailsView
        data={data}
        isPending={isPending}
        isError={isError}
        error={error}
        onRetry={refetch}
        size={size}
      />

      <ProductReviews
        data={reviews}
        isPending={isReviewsPending}
        isError={isReviewsError}
        error={reviewsError}
        onPageChange={setReviewsPage}
        resetChangePage={handleReviewCreated}
        productId={id}
      />
    </>
  );
};
