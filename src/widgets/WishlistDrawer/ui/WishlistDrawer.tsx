import {
  WishlistItems,
  useWishlistProducts,
  useWishlistStore,
} from '@/entities/wish-list';
import { WishlistButton } from '@/features/toggle-wishlist';
import sadBee from '@/shared/assets/img/error/sadBee.png';
import { getApiErrorCode } from '@/shared/errors';
import { ErrorState, ReusableDrawer, SkeletonJSX } from '@/shared/ui';
import { Button } from '@/shared/utils/antdComponents';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useShallow } from 'zustand/react/shallow';

import styles from './WishlistDrawer.module.scss';

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const WishlistDrawer = ({ open, onClose }: WishlistDrawerProps) => {
  const t = useTranslations('Wishlist');

  const { productsIds, hasHydrated, clearWishlist } = useWishlistStore(
    useShallow((state) => ({
      productsIds: state.productsIds,
      hasHydrated: state.hasHydrated,
      clearWishlist: state.clearWishlist,
    }))
  );

  const {
    data: products = [],
    isPending,
    isError,
    error,
    refetch,
  } = useWishlistProducts(productsIds, open);

  const isEmpty = productsIds.length === 0 || products.length === 0;
  const isClearDisabled = !hasHydrated || isPending || isError || isEmpty;

  const renderEmptyState = () => (
    <div className={styles.notfound}>
      {t('wishlistEmpty')}
      <Image
        src={sadBee}
        alt="sadBee"
        width={200}
        height={200}
      />
    </div>
  );

  const renderWishlistContent = () => {
    if (!hasHydrated || (productsIds.length > 0 && isPending)) {
      return (
        <SkeletonJSX
          length={3}
          title="60%"
          rows={1}
          width="90%"
        />
      );
    }

    if (isError) {
      return (
        <ErrorState
          onRetry={refetch}
          variant="compact"
          error={error}
          errorCode={getApiErrorCode(error)}
          showAction
        />
      );
    }

    if (isEmpty) {
      return renderEmptyState();
    }

    return (
      <WishlistItems
        products={products}
        onClose={onClose}
        renderWishlistButton={(productId) => <WishlistButton id={productId} />}
      />
    );
  };

  return (
    <ReusableDrawer
      title={
        <p>
          {t('title')}
          <br />
          {products.length
            ? t('wishlistCount', { count: products.length })
            : t('wishlistEmpty')}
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
        {renderWishlistContent()}
        <Button
          type="primary"
          htmlType="button"
          onClick={clearWishlist}
          disabled={isClearDisabled}
          className={styles.btn}>
          {t('clear')}
        </Button>
      </div>
    </ReusableDrawer>
  );
};
