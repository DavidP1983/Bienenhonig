'use client';
import {
  OrderItem,
  OrderSummary,
  useCartOrderStore,
  type TCartOrder,
} from '@/entities/cart';
import { CheckoutForm } from '@/features/checkout';
import { LazyMotion, domAnimation } from 'motion/react';
import { useTranslations } from 'next-intl';

import styles from './CheckoutPage.module.scss';

export const CheckoutPage = () => {
  const t = useTranslations('CheckoutPage');

  const cartOrder = useCartOrderStore((state) => state.cartOrder);
  const hasHydrated = useCartOrderStore((state) => state.hasHydrated);

  const renderSummary = (cartOrder: TCartOrder[]) => {
    if (!hasHydrated) {
      return <p className={styles.loading}>{t('loading')}</p>;
    }

    if (cartOrder.length === 0) {
      return <div className={styles.emptyData}>{t('submitted')}</div>;
    }

    return (
      <LazyMotion features={domAnimation}>
        <ul className={styles.order}>
          {cartOrder.map((item) => (
            <OrderItem.Root key={item.id}>
              <OrderItem.Description>
                <OrderItem.ProductInfo product={item} />
                <OrderItem.Details
                  size={item.size}
                  quantity={item.quantity}
                  unitPrice={item.variant.price}
                />
                <OrderItem.Discount
                  discountDesc={item.discountDesc}
                  minQuantity={item.variant.quantityDiscount?.minQuantity}
                />
              </OrderItem.Description>
              <OrderItem.Price
                totalPrice={item.totalPrice}
                quantityPrice={item.quantityPrice}
                hasDiscount={item.discountDesc.hasDiscount}
              />
            </OrderItem.Root>
          ))}
        </ul>
      </LazyMotion>
    );
  };

  return (
    <section
      className={styles.checkout}
      aria-labelledby="checkout">
      <div className="container">
        <h1
          id="checkout"
          className="title">
          {t('title')}
        </h1>
        <p className={styles.checkout__details}>{t('details')}</p>
        <div className={styles.checkout__blocks}>
          <div className={styles.shipping}>
            <h2 className={`subtitle ${styles.subTitle}`}>
              {t('shippingDetails')}
            </h2>
            <CheckoutForm />
          </div>
          <div className={styles.summery}>
            <h2 className={`subtitle ${styles.subTitle}`}>
              {t('orderSummary')}
            </h2>
            <div className={styles.items}>
              {renderSummary(cartOrder)}
              {cartOrder.length > 0 && <OrderSummary cartOrder={cartOrder} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
