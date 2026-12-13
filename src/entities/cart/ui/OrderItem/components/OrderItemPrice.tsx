import { useTranslations } from 'next-intl';

import styles from '../OrderItem.module.scss';

type OrderItemPriceProps = {
  totalPrice: number;
  quantityPrice: number;
  hasDiscount: boolean;
};

export const OrderItemPrice = ({
  quantityPrice,
  totalPrice,
  hasDiscount,
}: OrderItemPriceProps) => {
  const t = useTranslations('OrderItem');

  return (
    <div className={styles.price}>
      <strong>€ {totalPrice.toFixed(2)}</strong>

      {hasDiscount && (
        <div className={styles.quantityPrice}>
          {t('was')} € {quantityPrice.toFixed(2)}
        </div>
      )}
    </div>
  );
};
