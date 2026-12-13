import { Modal } from '@/shared/utils/antdComponents';
import type { ComponentProps } from 'react';

import styles from './ResultModal.module.scss';

type ResultModalProps = ComponentProps<typeof Modal>;

export const ResultModal = ({ children, ...props }: ResultModalProps) => {
  return (
    <Modal
      {...props}
      className={styles.modal}
      footer={null}>
      {children}
    </Modal>
  );
};
