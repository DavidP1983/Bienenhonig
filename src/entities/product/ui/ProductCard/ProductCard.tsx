import type { ReviewSummary } from '@/entities/review';
import { WishlistButton } from '@/features/toggle-wishlist';
import { Link } from '@/i18n/navigation';
import { FiAward } from '@/shared/assets/icons';
import { getProductUrl, isNewProduct } from '@/shared/lib';
import type { ViewMode } from '@/shared/types/types';
import { ProductImage, ReviewRating } from '@/shared/ui';
import { useTranslations } from 'next-intl';
import type { HoneyGuideAttributes, Product } from '../../model/types';
import { HoneyGuideExplanation } from '../HoneyGuideExplanation';

import styles from './ProductCard.module.scss';

type ProductCardHoneyGuideProps = {
  attributes: HoneyGuideAttributes | undefined;
  isBestMatch: boolean;
};

type Props = {
  product: Product;
  reviewSummary: ReviewSummary | undefined;
  viewMode: ViewMode;
  isBestSeller: boolean;
  isPriority: boolean;
  honeyGuide: ProductCardHoneyGuideProps;
};

export const ProductCard = ({
  product,
  reviewSummary,
  viewMode,
  isBestSeller,
  isPriority,
  honeyGuide,
}: Props) => {
  const t = useTranslations('ProductCard');
  const tHoneyGuide = useTranslations('HoneyGuide');

  const { attributes, isBestMatch } = honeyGuide;

  const viewCardMode = viewMode === 'list' ? styles.horizontal : '';

  const isInStock = product.variants.some((variant) => variant.quantity > 0);
  const isNew = isNewProduct(product.createdAt);

  return (
    <div className={`${styles.cardItem} ${viewCardMode}`}>
      <div className={styles.image}>
        {isNew && <div className={styles.newBadge}>{t('new')}</div>}
        {isBestSeller && (
          <div className={styles.bestSeller}>
            <FiAward />
            {t('bestSeller')}
          </div>
        )}
        <Link href={getProductUrl(product._id)}>
          <ProductImage
            image={product.images?.[0]}
            alt={product.images?.[0]?.alt ?? ''}
            width={200}
            height={200}
            sizes="200px"
            priority={isPriority}
          />
        </Link>
        <WishlistButton id={product._id} />
      </div>

      <div className={styles.description}>
        <div className={styles.sort}>{product.slug}</div>
        <div className={styles.matches}>
          {isBestMatch && (
            <span className={styles.bestHoneyMatch}>
              {tHoneyGuide('bestMatch')}
            </span>
          )}
          {attributes && product.honeyGuide?.flavorPreference && (
            <span className={styles.honeyFlavor}>
              {tHoneyGuide(`flavors.${product.honeyGuide.flavorPreference}`)}
            </span>
          )}
        </div>

        <div className={styles.seller}>
          {t('seller')} <span>{product.sellerName}</span>
        </div>

        <ul className={styles.variants}>
          {product.variants.map((item) => (
            <li
              key={item.size}
              className={styles.variant}>
              <Link
                href={getProductUrl(product._id, item.size)}
                className={styles.size}>
                {`${item.quantity} x ${item.size}`}
              </Link>
              <div className={styles.price}>
                {item.discountPercent > 0 && (
                  <span className={styles.discount}>
                    {t('discount')} {item.discountPercent}%
                  </span>
                )}
                <span>&#8364; </span>
                {item.price}
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.review}>
          <ReviewRating averageRating={reviewSummary?.averageRating ?? 0} />
          <Link
            href={`${getProductUrl(product._id)}#reviews`}
            className={styles.rating}
            scroll={false}>
            {t('reviews', { count: reviewSummary?.reviewCount ?? 0 })}
          </Link>
        </div>

        {attributes && (
          <HoneyGuideExplanation
            productTitle={tHoneyGuide('explanation.title', {
              product: product.title,
            })}
            attributes={attributes}
            product={product}
          />
        )}

        <div className={isInStock ? styles.inStock : styles.outStock}>
          <div className={styles.indicator}></div>
          <div className={styles.units}>
            {isInStock ? `${t('inStock')}` : `${t('outOfStock')}`}
          </div>
        </div>
      </div>

      <div className={styles.btn}>
        <Link
          href={getProductUrl(product._id)}
          className={isInStock ? styles.checkOut : styles.outOfOrder}>
          {isInStock ? t('checkout') : t('notify')}
        </Link>
      </div>
    </div>
  );
};
