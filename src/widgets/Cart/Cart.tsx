'use client';
import { useCartOrderStore } from '@/entities/cart';
import { TbShoppingBag } from '@/shared/assets/icons';
import dynamic from 'next/dynamic';
import { useState } from 'react';

import styles from './Cart.module.scss';

const CartDrawer = dynamic(() =>
  import('@/widgets/CartDrawer/CartDrawer').then((mod) => mod.CartDrawer)
);

export const Cart = () => {
  const cartCount = useCartOrderStore((state) => state.cartCount);
  const [open, setOpen] = useState(false);
  // const [hasOpen, setHasOpen] = useState(false);

  return (
    <>
      <button
        title="shopping cart"
        className={styles.btn}
        onClick={() => setOpen(true)}
        aria-label={`Cart, ${cartCount} Article`}
        aria-haspopup="dialog"
        aria-expanded={open}>
        <TbShoppingBag className={styles.shopping} />
        <span
          className={styles.count}
          aria-hidden="true">
          {cartCount}
        </span>
      </button>
      {/* {hasOpen && <OrderConfirm open={open} setOpen={setOpen} />} */}
      <CartDrawer
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
};
