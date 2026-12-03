import { Button, ResultModal } from '@/shared/ui';
import { Spin } from 'antd';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { useShallow } from 'zustand/react/shallow';
import { useHoneyGuideStore } from '../model/guide.store';

import styles from './ProductHoneyGuide.module.scss';

const HoneyGuide = dynamic(
  () =>
    import('@/features/product-filters/ui/HoneyGuide').then(
      (mod) => mod.HoneyGuide
    ),
  {
    loading: () => (
      <div className={styles.modalLoader}>
        <Spin size="large" />
      </div>
    ),
  }
);

export const ProductHoneyGuide = () => {
  const t = useTranslations('ProductFilter');

  const { isHoneyGuideActive, open, close, isOpen, find } = useHoneyGuideStore(
    useShallow((state) => ({
      open: state.open,
      close: state.close,
      isOpen: state.isOpen,
      find: state.find,
      isHoneyGuideActive: state.attributes !== null,
    }))
  );

  return (
    <>
      <Button
        type="default"
        onClick={open}
        className={styles.btn}
        aria-expanded={isHoneyGuideActive}
        aria-controls="honey-guide-modal">
        {t('guid')}
      </Button>

      <ResultModal
        title={<p>{t('guid')}</p>}
        classNames={{
          header: `${styles.modalTitle}`,
        }}
        centered
        destroyOnClose
        open={isOpen}
        onCancel={close}
        closable={{ 'aria-label': 'Custom Close Button' }}>
        <HoneyGuide onFind={find} />
      </ResultModal>
    </>
  );
};
