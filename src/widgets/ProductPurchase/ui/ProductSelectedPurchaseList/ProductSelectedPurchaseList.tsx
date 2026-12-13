import { OrderItem } from '@/entities/cart';
import type { SelectedItemDescription } from '@/entities/product';
import { AnimatePresence, LazyMotion, domAnimation } from 'motion/react';
import { useTranslations } from 'next-intl';

import styles from './ProductSelectedPurchaseList.module.scss';

type Props = {
  selectedItemsData: SelectedItemDescription[];
  total: number;
  removeItemFromTheList: (size: string) => void;
};

export const ProductSelectedPurchaseList = ({
  selectedItemsData,
  total,
  removeItemFromTheList,
}: Props) => {
  const t = useTranslations('ProductPurchase');

  return (
    <>
      <LazyMotion features={domAnimation}>
        <ul className={styles.purchaseItems}>
          <AnimatePresence mode="sync">
            {selectedItemsData.map((item) => {
              return (
                <OrderItem.Root key={item.size}>
                  <OrderItem.Description>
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
                  <OrderItem.Remove
                    size={item.size}
                    onRemove={() => removeItemFromTheList(item.size)}
                  />
                </OrderItem.Root>
              );
            })}
          </AnimatePresence>
        </ul>
      </LazyMotion>

      <div className={styles.total}>
        <div className={styles.label}>{t('total')}</div>
        <strong>€{total.toFixed(2)}</strong>
      </div>
    </>
  );
};
