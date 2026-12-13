'use client';
import {
  OrderItem,
  OrderSummary,
  useCartOrderStore,
  type TCartOrder,
} from '@/entities/cart';
import { useRouter } from '@/i18n/navigation';
import sadBee from '@/shared/assets/img/error/sadBee.png';
import { ReusableDrawer, UndoNotification } from '@/shared/ui';
import { message } from '@/shared/utils/antdComponents';
import { LazyMotion, domAnimation } from 'motion/react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useUndoDelete } from './model/useUndoDelete';

import styles from './CartDrawer.module.scss';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CartDrawer = ({ open, onClose }: CartDrawerProps) => {
  const t = useTranslations('OrderConfirmation');

  const router = useRouter();

  const { cartOrder, removeOrder } = useCartOrderStore(
    useShallow((state) => ({
      cartOrder: state.cartOrder,
      removeOrder: state.removeOrder,
    }))
  );

  const {
    visibleCartOrder,
    pendingDeletes,
    handleUndo,
    handleRemoveOrder,
    handleComplete,
  } = useUndoDelete({ cartOrder, removeOrder });

  /* Эффект для вызова сообщения по отмене удаления заказа из корзины */
  useEffect(() => {
    if (!pendingDeletes.length) {
      message.destroy('undo-key');
      return;
    }

    message.open({
      key: 'undo-key',
      className: styles.messageUndo,
      content: (
        <UndoNotification
          undoBtnText={t('undo')}
          text={t('itemRemoved', { count: pendingDeletes.length })}
          resetKey={pendingDeletes.length}
          onUndo={handleUndo}
          onComplete={handleComplete}
        />
      ),
      duration: 0,
    });
  }, [pendingDeletes.length, handleUndo, handleComplete, t]);

  /* Список заказа */
  const renderOrder = (items: TCartOrder[]) => {
    if (!items.length) {
      return (
        <div className={styles.emptyData}>
          {t('emptyOrders')}
          <Image
            src={sadBee}
            alt="sadBee"
            width={200}
            height={200}
          />
        </div>
      );
    }
    return (
      <LazyMotion features={domAnimation}>
        <ul className={styles.order}>
          {items.map((item) => (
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
              <OrderItem.Remove
                size={item.size}
                onRemove={() => handleRemoveOrder(item.id)}
                confirmRemove={true}
              />
            </OrderItem.Root>
          ))}
        </ul>
      </LazyMotion>
    );
  };

  return (
    <ReusableDrawer
      title={
        <p>
          {t('title')}
          <br />
          {visibleCartOrder.length
            ? t('cartCount', { count: visibleCartOrder.length })
            : t('cartEmpty')}
        </p>
      }
      open={open}
      onClose={onClose}
      placement="right"
      classNames={{
        wrapper: `${styles.drawerContent}`,
        mask: `${styles.drawerMask}`,
        header: `${styles.drawerTitle}`,
        content: `${styles.drawerClose}`,
      }}
      width={500}>
      <div className={styles.wrapper}>
        {renderOrder(visibleCartOrder)}
        {visibleCartOrder.length > 0 && (
          <OrderSummary
            cartOrder={visibleCartOrder}
            enabled={open}
            onCheckout={() => {
              onClose();
              router.push('/checkout');
            }}
          />
        )}
      </div>
    </ReusableDrawer>
  );
};
