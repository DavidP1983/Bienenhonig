import { useDelivery } from '@/entities/delivery';
import { IoAlertCircleOutline } from '@/shared/assets/icons';
import { Button, Spin } from '@/shared/utils/antdComponents';
import { useTranslations } from 'next-intl';
import { calculateOrderSummary } from '../../model/lib/calculateOrderSummary';
import type { TCartOrder } from '../../model/types';

import styles from './OrderSummary.module.scss';

type OrderSummaryProps = {
  cartOrder: TCartOrder[];
  onCheckout?: () => void;
  enabled?: boolean;
};

export const OrderSummary = ({
  cartOrder,
  onCheckout,
  enabled,
}: OrderSummaryProps) => {
  const t = useTranslations('OrderConfirmation');

  const { data, isPending, isError, refetch } = useDelivery(enabled);

  const deliveryPrice = data?.deliveryPrice;

  if (isPending) {
    return (
      <div className={styles.orderSummary}>
        <div className={styles.spinner}>
          <p>{t('calculating')}</p>
          <Spin
            size="large"
            aria-hidden="true"
          />
        </div>
      </div>
    );
  }

  if (isError || deliveryPrice === undefined) {
    return (
      <div className={styles.orderSummary}>
        <div
          className={styles.error}
          role="alert">
          <IoAlertCircleOutline
            aria-hidden="true"
            className={styles.icon}
          />
          <p>{t('calculationError')}</p>
          <Button
            type="default"
            onClick={() => refetch()}
            htmlType="button">
            {t('tryAgain')}
          </Button>
        </div>
      </div>
    );
  }

  /* Расчет итоговой цены, доставки */
  const { productsTotal, deliveryTotal, grandTotal } = calculateOrderSummary({
    cartOrder,
    deliveryPrice,
  });

  if (deliveryTotal === undefined || grandTotal === undefined) {
    return null;
  }

  return (
    <div className={styles.orderSummary}>
      <div className={styles.total}>
        <div>
          <span className={styles.label}>{t('subtotal')}</span>
          <strong>€{productsTotal.toFixed(2)}</strong>
        </div>

        <div>
          <span className={styles.label}>{t('shipping')}</span>
          <strong>€{deliveryTotal.toFixed(2)}</strong>
        </div>

        <div>
          <span className={styles.label}>{t('total')}</span>
          <strong>€{grandTotal.toFixed(2)}</strong>
        </div>
      </div>

      {onCheckout && (
        <div className={styles.btnWrapper}>
          <Button
            type="primary"
            htmlType="button"
            onClick={onCheckout}
            className={styles.btnConfirmOrder}>
            {t('checkout')}
          </Button>
        </div>
      )}
    </div>
  );
};
