import type { DiscountDescription } from '@/entities/product';
import { useTranslations } from 'next-intl';

import styles from '../OrderItem.module.scss';

type OrderItemDiscountProps = {
  discountDesc: DiscountDescription;
  minQuantity?: number;
};

export const OrderItemDiscount = ({
  discountDesc,
  minQuantity,
}: OrderItemDiscountProps) => {
  const t = useTranslations('OrderItem');

  const { discount, discountType, hasDiscount } = discountDesc;

  const showDiscount =
    discount > 0 &&
    (discountType === 'regular' ||
      (discountType === 'quantity' && hasDiscount));

  if (!showDiscount) {
    return null;
  }

  const discountLabel =
    discountType === 'quantity'
      ? t('quantityDiscount', {
          discount,
          minQuantity: minQuantity ?? 3,
        })
      : t('discount', {
          discount,
        });

  return <div className={styles.discount}>{discountLabel}</div>;
};
