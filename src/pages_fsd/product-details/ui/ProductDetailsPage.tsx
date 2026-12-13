import { ProductDetails } from '@/widgets/ProductDetails';

import styles from './ProductDetailsPage.module.scss';

export const ProductDetailsPage = ({
  id,
  size,
}: {
  id: string;
  size?: string;
}) => {
  return (
    <section
      className={styles.details}
      aria-labelledby="product-details">
      <div className="container">
        <ProductDetails
          id={id}
          size={size}
        />
      </div>
    </section>
  );
};
