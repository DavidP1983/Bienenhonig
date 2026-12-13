'use client';
import { ResultModal } from '@/shared/ui';
import { useTranslations } from 'next-intl';
import { ReviewCreateForm } from '../ReviewCreateForm/ReviewCreateForm';

import styles from './ReviewCreateModal.module.scss';

type ReviewCreateModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  productId: string;
  resetChangePage?: () => void;
};

export const ReviewCreateModal = ({
  isModalOpen,
  closeModal,
  productId,
  resetChangePage,
}: ReviewCreateModalProps) => {
  const t = useTranslations('ProductReview');

  return (
    <>
      <ResultModal
        title={<p>{t('titleForm')}</p>}
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onCancel={closeModal}
        footer={null}
        destroyOnClose
        centered
        classNames={{
          header: `${styles.modalTitle}`,
          wrapper: `${styles.modalWrapper}`,
        }}>
        <ReviewCreateForm
          productId={productId}
          onCancel={closeModal}
          onReviewCreated={resetChangePage}
        />
      </ResultModal>
    </>
  );
};
