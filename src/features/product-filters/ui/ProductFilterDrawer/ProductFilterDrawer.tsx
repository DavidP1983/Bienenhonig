import { BsSliders2 } from '@/shared/assets/icons';
import { ReusableDrawer } from '@/shared/ui';
import { Button, Spin } from '@/shared/utils/antdComponents';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useFilterStore } from '../../model';

import styles from './ProductFilterDrawer.module.scss';

const ProductFilters = dynamic(
  () =>
    import('../ProductFilters/ProductFilters').then(
      (mod) => mod.ProductFilters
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

  const { clearAllFilters, applyFilter, cancelDraft } = useFilterStore(
    useShallow((state) => ({
      clearAllFilters: state.clearAllFilters,
      applyFilter: state.applyFilter,
      cancelDraft: state.cancelDraft,
    }))
  );

  return (
    <>
      <Button
        type="default"
        onClick={() => setFilterOpen(true)}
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
        classNames={{
          body: `${styles.drawerBody}`,
          header: `${styles.drawerTitle}`,
        }}>
        <ProductFilters enabled={filterOpen} />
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
