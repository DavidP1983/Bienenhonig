import type { ReactNode } from 'react';

import styles from '../OrderItem.module.scss';

type OrderItemDescriptionProps = {
  children: ReactNode;
};

export const OrderItemDescription = ({
  children,
}: OrderItemDescriptionProps) => {
  return <div className={styles.desc}>{children}</div>;
};
