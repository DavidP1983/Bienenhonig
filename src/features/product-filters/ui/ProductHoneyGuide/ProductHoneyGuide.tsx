import { ResultModal } from '@/shared/ui';
import { Button, Spin } from '@/shared/utils/antdComponents';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { useShallow } from 'zustand/react/shallow';
import { useHoneyGuideStore } from '../../model/store/guide.store';

import styles from './ProductHoneyGuide.module.scss';

const HoneyGuide = dynamic(
  () =>
    import('@/features/product-filters/ui/HoneyGuide/HoneyGuide').then(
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

  const { open, close, isOpen, find } = useHoneyGuideStore(
    useShallow((state) => ({
      open: state.open,
      close: state.close,
      isOpen: state.isOpen,
      find: state.find,
    }))
  );

  return (
    <>
      <Button
        type="default"
        onClick={open}
        className={styles.btn}
        aria-expanded={isOpen}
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
