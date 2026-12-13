import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

type OrderItemRootProps = {
  children: ReactNode;
};

import styles from '../OrderItem.module.scss';

export const OrderItemRoot = ({ children }: OrderItemRootProps) => {
  return (
    <m.li
      className={styles.item}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.4,
        ease: 'easeInOut',
      }}>
      {children}
    </m.li>
  );
};
