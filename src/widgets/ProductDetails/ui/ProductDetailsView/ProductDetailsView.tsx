import { ProductDetailsContent, type Product } from '@/entities/product';
import { getApiErrorCode } from '@/shared/errors/getApiErrorCode';
import { ErrorState, Spinner } from '@/shared/ui';
import { ProductPurchase } from '@/widgets/ProductPurchase';
import { RelatedProducts } from '@/widgets/RelatedProducts';
import { memo } from 'react';

import styles from '../ProductDetails/ProductDetails.module.scss';

type Props = {
  data: Product | undefined;
  isPending: boolean;
  isError: boolean;
  error: Error | null;
  onRetry: () => void;
  size?: string;
};

const ProductDetailsViewComponent = ({
  data,
  isPending,
  isError,
  error,
  onRetry,
  size,
}: Props) => {
  const renderContent = () => {
    if (isPending) {
      return (
        <div className={styles.failure}>
          <Spinner />
        </div>
      );
    }

    if (isError || !data) {
      return (
        <div className={styles.failure}>
          <ErrorState
            onRetry={onRetry}
            error={error}
            errorCode={getApiErrorCode(error)}
            showAction
          />
        </div>
      );
    }

    return (
      <>
        <ProductDetailsContent data={data} />

        <div className={styles.detailsSidebar}>
          <ProductPurchase
            key={data._id}
            data={data}
            size={size}
          />
          <RelatedProducts currentProductId={data._id} />
        </div>
      </>
    );
  };

  return <div className={styles.detailsContainer}>{renderContent()}</div>;
};

export const ProductDetailsView = memo(ProductDetailsViewComponent);
