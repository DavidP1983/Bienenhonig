import {
  ProductFilterDrawer,
  ProductHoneyGuide,
} from '@/features/product-filters';
import type { ViewMode } from '@/shared/types/types';
import { useTranslations } from 'next-intl';
import { ProductViewToggle } from '../ProductViewToggle';

import styles from './ProductsToolBar.module.scss';

type ProductToolBarProps = {
  page: number;
  pageSize: number;
  total: number;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  isHoneyGuideActive: boolean;
  shouldShowProductResults: boolean;
  resultCount: number;
};

export const ProductToolBar = ({
  page,
  pageSize,
  total,
  onChangeViewMode,
  viewMode,
  isHoneyGuideActive,
  shouldShowProductResults,
  resultCount,
}: ProductToolBarProps) => {
  const t = useTranslations('Products');

  const showingItems = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const showingPerPage = Math.min(page * pageSize, total);

  return (
    <div className={styles.toolBar}>
      <div className={styles.toolBar__controller}>
        <ProductViewToggle
          viewMode={viewMode}
          onChangeViewMode={onChangeViewMode}
        />
        <div className={styles.toolBar__actions}>
          <ProductFilterDrawer
            isHoneyGuideActive={isHoneyGuideActive}
            resultCount={resultCount}
          />
          <ProductHoneyGuide />
        </div>
      </div>
      {shouldShowProductResults && (
        <p className={styles.toolBar__totalItemPerPage}>
          {t('showingItems', {
            showingItems,
            showingPerPage,
            total,
          })}
        </p>
      )}
    </div>
  );
};
