import { Product } from '@/entities/product/model/types';
import type { CombineFilter } from '@/features/product-filters/model/types';
import { useEffect, useMemo, useState } from 'react';

const DEFAULT_PAGE_SIZE = 4;

export const useProductPagination = (
  data: Product[],
  filter: CombineFilter,
  search: string
) => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  /* Reset the page when filters change */
  useEffect(() => {
    setPage(1);
  }, [filter, search, setPage]);

  const total = data.length;

  const paginatedData = useMemo(() => {
    const startIndex = (page - 1) * pageSize;

    return data.slice(startIndex, startIndex + pageSize);
  }, [data, page, pageSize]);

  const onPageChange = (page: number, pageSize: number) => {
    setPage(page);
    setPageSize(pageSize);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return {
    paginatedData,
    page,
    pageSize,
    total,
    onPageChange,
  };
};
