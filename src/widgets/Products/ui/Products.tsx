'use client';
import { useBestSeller, useProducts } from '@/entities/product/model';
import { useReviewSummary } from '@/entities/review/model/useReviewSummary';
import { useFilter, useSelectAndFilterSort } from '@/features/product-filters';
import {
  AppliedFilterChips,
  ProductSearch,
} from '@/features/product-filters/ui';
import {
  ProductPagination,
  useProductPagination,
} from '@/features/product-pagination';
import { ErrorBoundary } from '@/shared/ui';
import { useShallow } from 'zustand/react/shallow';
import { ProductContent } from '.';
import { useHoneyGuideRecommendation, useProductViewMode } from '../model';
import { ProductToolBar } from './ProductToolBar';

import styles from './Products.module.scss';

export const Products = () => {
  /* Запросы по получению данных*/
  const { data, isPending, isError, refetch, error } = useProducts();
  const { data: bestSeller } = useBestSeller();
  const {
    data: reviewSummary,
    isPending: isPendingReview,
    isError: isErrorReview,
  } = useReviewSummary();

  /* Product View Mode */
  const { viewMode, handleViewModeChange } = useProductViewMode();

  /* Фильтрация Store*/
  const { filter, search } = useFilter(
    useShallow((state) => ({
      filter: state.filter,
      search: state.search,
    }))
  );

  const { filteredData, resultCount } = useSelectAndFilterSort(
    data,
    filter,
    search
  );

  /* Фильтрация Honey Guid Hook*/
  const { isHoneyGuideActive, recommendedProducts } =
    useHoneyGuideRecommendation(data);

  /* Пагинация */
  const { paginatedData, page, pageSize, total, onPageChange } =
    useProductPagination(filteredData, filter, search);

  /* При появлении одного из тригеров скрывать инфо о продукте на странице*/
  const shouldShowProductResults =
    !isHoneyGuideActive && !isPending && !isError && (data?.length ?? 0) > 0;

  /* Данный которые мы передаем ниже */
  const productsToDisplay = isHoneyGuideActive
    ? recommendedProducts
    : paginatedData;

  return (
    <>
      <div className={styles.searchInput}>
        <ProductSearch />
      </div>
      <AppliedFilterChips />
      <ProductToolBar
        page={page}
        pageSize={pageSize}
        total={total}
        viewMode={viewMode}
        onChangeViewMode={handleViewModeChange}
        resultCount={resultCount}
        isHoneyGuideActive={isHoneyGuideActive}
        shouldShowProductResults={shouldShowProductResults}
      />
      <div className={styles.productSection}>
        <div>
          <ErrorBoundary>
            <ProductContent
              products={{
                data: productsToDisplay,
                bestSellerIds: bestSeller ?? [],
              }}
              query={{
                isPending,
                isError,
                error,
                onRetry: refetch,
              }}
              reviews={{
                reviewSummary,
                isPendingReview,
                isErrorReview,
              }}
              viewMode={viewMode}
            />
          </ErrorBoundary>

          {!isHoneyGuideActive && (
            <div className={styles.pagination}>
              <ProductPagination
                page={page}
                pageSize={pageSize}
                total={total}
                onPageChange={onPageChange}
                shouldShowProductResults={shouldShowProductResults}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};
