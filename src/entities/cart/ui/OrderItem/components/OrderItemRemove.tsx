import { Popconfirm } from '@/shared/utils/antdComponents';
import { useTranslations } from 'next-intl';

import styles from '../OrderItem.module.scss';

type OrderItemRemoveProps = {
  onRemove?: () => void;
  confirmRemove?: boolean;
  size: string;
};

export const OrderItemRemove = ({
  onRemove,
  confirmRemove = false,
  size,
}: OrderItemRemoveProps) => {
  const t = useTranslations('OrderItem');

  const removeButton = (
    <button
      type="button"
      className={styles.remove}
      aria-label={`Remove variant ${size}`}
      onClick={confirmRemove ? undefined : onRemove}>
      &times;
    </button>
  );

  if (!confirmRemove) {
    return removeButton;
  }

  return (
    <Popconfirm
      placement="topRight"
      title={t('removeConfirmTitle')}
      description={t('removeConfirmDesc')}
      okText={t('okText')}
      cancelText={t('cancelText')}
      onConfirm={onRemove}>
      {removeButton}
    </Popconfirm>
  );
};
