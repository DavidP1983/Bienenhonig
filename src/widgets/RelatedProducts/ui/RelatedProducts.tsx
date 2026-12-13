import { useRelatedProducts } from '@/entities/product';
import { Link } from '@/i18n/navigation';
import { IoIosArrowForward } from '@/shared/assets/icons';
import { getApiErrorCode } from '@/shared/errors/getApiErrorCode';
import { getProductUrl } from '@/shared/lib';
import { ErrorState, ProductImage, SkeletonJSX } from '@/shared/ui';
import { useTranslations } from 'next-intl';

import styles from './RelatedProducts.module.scss';

type Props = {
  currentProductId: string;
};

const LIMIT = 3;

export const RelatedProducts = ({ currentProductId }: Props) => {
  const t = useTranslations('ProductPurchase');

  const { data, isPending, isError, error, refetch } = useRelatedProducts(
    currentProductId,
    LIMIT
  );

  const renderContent = () => {
    if (isPending) {
      return (
        <SkeletonJSX
          length={3}
          title="60%"
          rows={1}
          width={['100%', '70%']}
        />
      );
    }

    if (isError || !data) {
      return (
        <ErrorState
          errorCode={getApiErrorCode(error)}
          onRetry={refetch}
          variant="compact"
          showAction
        />
      );
    }

    return (
      <ul className={styles.related__list}>
        {data.map((product) => (
          <li
            key={product._id}
            className={styles.related__item}>
            <Link
              href={getProductUrl(product._id)}
              className={styles.related__link}>
              <div className={styles.related__image}>
                <ProductImage
                  image={product.images?.[0]}
                  alt={product.images?.[0]?.alt ?? ''}
                  width={80}
                  height={80}
                  sizes="80px"
                />
              </div>

              <div className={styles.related__content}>
                <h3 className={styles.related__name}>{product.title}</h3>

                {product.variants.length > 0 && (
                  <p className={styles.related__price}>
                    {t('relatedProductPrice')} €
                    {Math.min(
                      ...product.variants.map((variant) => variant.price)
                    ).toFixed(2)}
                  </p>
                )}
              </div>

              <span
                className={styles.related__arrow}
                aria-hidden="true">
                <IoIosArrowForward />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className={styles.related}>
      <h2 className={`title ${styles.related__title}`}>
        {t('relatedProductTitle')}
      </h2>
      {renderContent()}
    </div>
  );
};
