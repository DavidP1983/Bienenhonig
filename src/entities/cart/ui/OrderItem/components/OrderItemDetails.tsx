import { useTranslations } from 'next-intl';

import styles from '../OrderItem.module.scss';

type OrderItemDetailsProps = {
  size: string;
  quantity: number;
  unitPrice: number;
};

export const OrderItemDetails = ({
  size,
  quantity,
  unitPrice,
}: OrderItemDetailsProps) => {
  const t = useTranslations('OrderItem');

  return (
    <div className={styles.productDetails}>
      <strong>
        {size} × {quantity}
      </strong>
      <div className={styles.units}>
        €{unitPrice.toFixed(2)} {t('perUnit')}
      </div>
    </div>
  );
};
