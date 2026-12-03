import { BsSliders2 } from '@/shared/assets/icons';
import { Button, ReusableDrawer } from '@/shared/ui';
import { Spin } from 'antd';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useFilter } from '..';

import styles from './ProductFilterDrawer.module.scss';

const ProductFilter = dynamic(
  () =>
    import('@/features/product-filters/ui/ProductFilters').then(
      (mod) => mod.ProductFilter
    ),
  {
    loading: () => (
      <div className={styles.modalLoader}>
        <Spin size="large" />
      </div>
    ),
  }
);

type ProductFilterDrawerProps = {
  isHoneyGuideActive: boolean;
  resultCount: number;
};

export const ProductFilterDrawer = ({
  isHoneyGuideActive,
  resultCount,
}: ProductFilterDrawerProps) => {
  const t = useTranslations('ProductFilter');
  const [filterOpen, setFilterOpen] = useState(false);

  const { clearAllFilters, applyFilter, cancelDraft } = useFilter(
    useShallow((state) => ({
      clearAllFilters: state.clearAllFilters,
      applyFilter: state.applyFilter,
      cancelDraft: state.cancelDraft,
    }))
  );

  const openProductFilters = () => {
    setFilterOpen(true);
  };

  return (
    <>
      <Button
        type="default"
        onClick={openProductFilters}
        disabled={isHoneyGuideActive}
        className={styles.btn}
        icon={<BsSliders2 className={styles.icon} />}>
        {t('filter')}
      </Button>

      <ReusableDrawer
        title={<p>{t('title')}</p>}
        open={filterOpen}
        onClose={() => {
          cancelDraft();
          setFilterOpen(false);
        }}
        placement="right"
        width={500}
        styles={{
          body: `${styles.drawerBody}`,
          header: `${styles.drawerTitle}`,
        }}>
        <ProductFilter />
        <div className={styles.drawerBtns}>
          <Button
            type="default"
            htmlType="button"
            onClick={clearAllFilters}>
            {t('reset')}
          </Button>
          <Button
            type="primary"
            htmlType="button"
            onClick={() => {
              applyFilter();
              setFilterOpen(false);
            }}>
            {t('apply', { count: resultCount })}
          </Button>
          <p>{t('showResults', { count: resultCount })}</p>
        </div>
      </ReusableDrawer>
    </>
  );
};
