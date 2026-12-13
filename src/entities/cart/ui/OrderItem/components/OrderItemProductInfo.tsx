import type { OrderItemProductData } from '@/entities/cart/model/types/types';
import { ProductImage } from '@/shared/ui';
import { useTranslations } from 'next-intl';

import styles from '../OrderItem.module.scss';

type OrderItemProductInfoProps = {
  product: OrderItemProductData;
};

export const OrderItemProductInfo = ({
  product,
}: OrderItemProductInfoProps) => {
  const t = useTranslations('OrderItem');

  const { image, seller, title } = product;

  return (
    <div className={styles.productInfo}>
      {image?.[0] && (
        <ProductImage
          className={styles.image}
          alt={image[0].alt ?? ''}
          image={image[0]}
          width={200}
          height={200}
        />
      )}

      <div className={styles.seller}>
        {title && <strong>{title}</strong>}

        {seller && (
          <span>
            {t('seller')}: {seller}
          </span>
        )}
      </div>
    </div>
  );
};
