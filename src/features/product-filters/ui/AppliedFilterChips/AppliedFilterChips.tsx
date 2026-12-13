import { useCategories, type Category } from '@/entities/category';
import type { Locale } from '@/shared/types/types';
import { Button, Tag } from '@/shared/utils/antdComponents';
import { useLocale, useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useFilterStore } from '../../model';
import { useHoneyGuideStore } from '../../model/store/guide.store';

import styles from './AppliedFilterChips.module.scss';

interface CategoryChipsProps {
  categoryIds: string[];
  categories: Category[] | undefined;
  locale: Locale;
  onRemove: (id: string) => void;
}

const CategoryChips = ({
  categoryIds,
  categories,
  locale,
  onRemove,
}: CategoryChipsProps) => (
  <>
    {categoryIds.map((categoryId) => {
      const category = categories?.find((item) => item._id === categoryId);

      return (
        <Tag
          key={categoryId}
          closable
          onClose={() => onRemove(categoryId)}>
          {category?.name[locale] ?? categoryId}
        </Tag>
      );
    })}
  </>
);

interface PriceChipProps {
  minPrice: number | null;
  maxPrice: number | null;
  formatPrice: (price: number) => string;
  onRemove: () => void;
}

const PriceChip = ({
  minPrice,
  maxPrice,
  formatPrice,
  onRemove,
}: PriceChipProps) => (
  <Tag
    closable
    onClose={onRemove}>
    {minPrice !== null && formatPrice(minPrice)}
    {minPrice !== null && maxPrice !== null && ' – '}
    {minPrice === null && '≤ '}
    {maxPrice !== null && formatPrice(maxPrice)}
    {maxPrice === null && ' ≥'}
  </Tag>
);

interface SortChipProps {
  value: string;
  t: ReturnType<typeof useTranslations>;
  onRemove: () => void;
}

const SortChip = ({ value, t, onRemove }: SortChipProps) => {
  const labels: Record<string, string> = {
    alphabetic: t('sortAlphabetic'),
    'L-H': t('sortPriceLowToHigh'),
    'H-L': t('sortPriceHighToLow'),
  };

  return (
    <Tag
      closable
      onClose={onRemove}>
      {labels[value] ?? value}
    </Tag>
  );
};

export const AppliedFilterChips = () => {
  const t = useTranslations('ProductFilter');
  const locale = useLocale() as Locale;

  const isOpen = useHoneyGuideStore((state) => state.isOpen);

  const {
    filter,
    removeCategory,
    removePriceRange,
    removeSort,
    clearAllFilters,
  } = useFilterStore(
    useShallow((state) => ({
      filter: state.filter,
      removeCategory: state.removeCategory,
      removePriceRange: state.removePriceRange,
      removeSort: state.removeSort,
      clearAllFilters: state.clearAllFilters,
    }))
  );

  const { data: categories } = useCategories(isOpen);

  const { checkbox, minPrice, maxPrice, select } = filter;

  const hasPriceFilter = minPrice !== null || maxPrice !== null;
  const hasActiveFilters =
    checkbox.length > 0 || hasPriceFilter || Boolean(select);

  const numberFormatter = useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 2,
      }),
    [locale]
  );
  const formatPrice = (price: number) => numberFormatter.format(price);

  return (
    <div
      className={styles.chips}
      data-empty={!hasActiveFilters}>
      <div className={styles.chips__content}>
        <h2 className={styles.chips__title}>{t('activeFilters')}</h2>
        <div className={styles.chips__list}>
          <CategoryChips
            categoryIds={checkbox}
            categories={categories}
            locale={locale}
            onRemove={removeCategory}
          />

          {hasPriceFilter && (
            <PriceChip
              minPrice={minPrice}
              maxPrice={maxPrice}
              formatPrice={formatPrice}
              onRemove={removePriceRange}
            />
          )}

          {select && (
            <SortChip
              value={select}
              t={t}
              onRemove={removeSort}
            />
          )}
        </div>
        <Button
          type="text"
          onClick={clearAllFilters}
          id={styles.btnReset}
          className={styles.chips__reset}>
          {t('reset')}
        </Button>
      </div>
    </div>
  );
};
