'use client';
import { getVariantPrice } from '@/entities/product';
import type { Product, Variants } from '@/entities/product/model/types';
import { BackInStockSubscribeForm } from '@/features/back-instock-subscribe';
import { PiShoppingCart } from '@/shared/assets/icons';
import { ProductUnavailable } from '@/shared/ui';
import { Button, message } from '@/shared/utils/antdComponents';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { addProductToCart } from '../../model/addProductToCart';
import { getSelectedItemsData } from '../../model/getSelectedItemsData';
import { useProductPurchase } from '../../model/useProductPurchase';
import { ProductSelectedPurchaseList } from '../ProductSelectedPurchaseList/ProductSelectedPurchaseList';

import styles from './ProductPurchase.module.scss';

export type ProductPurchaseProps = {
  data: Product;
  size?: string;
};

export const ProductPurchase = ({ data, size }: ProductPurchaseProps) => {
  const t = useTranslations('ProductPurchase');

  const availableVariants = data.variants.filter(
    (variant) => variant.quantity > 0
  );

  const {
    selectedVariant,
    quantity,
    handleVariantChange,
    selectedItems,
    decrement,
    increment,
    removeItemFromTheList,
    removeAllItemsAfterAddToCart,
  } = useProductPurchase(availableVariants, size);

  const { items: selectedItemsData, total } = useMemo(
    () => getSelectedItemsData(data, selectedItems),
    [data, selectedItems]
  );

  if (!selectedVariant) {
    return (
      <ProductUnavailable>
        <BackInStockSubscribeForm productId={data._id} />
      </ProductUnavailable>
    );
  }

  /* Добавляем выбранное в корзину */
  const handleAddToCart = () => {
    const result = addProductToCart({
      product: data,
      selectedItems: selectedItemsData,
    });

    if (!result.success) {
      message.error(
        result.reason === 'empty' ? t('emptySelection') : t('insufficientStock')
      );
      return;
    }
    message.success(t('productsAddedToCart'));
    removeAllItemsAfterAddToCart();
  };

  const renderVariantPrice = (variant: Variants) => {
    const selectedItem = selectedItems.find(
      (item) => item.size === variant.size
    );

    const variantQuantity = selectedItem?.quantity ?? 0;
    const { originalPrice, originalPriceWithDiscount, discountDesc } =
      getVariantPrice(variant, variantQuantity);

    switch (discountDesc.discountType) {
      case 'quantity':
        return (
          <>
            <strong className={styles.originalPrice}>
              €{originalPrice.toFixed(2)}
            </strong>
            <span className={styles.quantityDiscount}>
              {t('quantityDiscount', {
                discount: discountDesc.discount,
                minQuantity: variant.quantityDiscount?.minQuantity ?? 3,
              })}
            </span>
          </>
        );
      case 'regular':
        return (
          <>
            <strong className={styles.priceDiscount}>
              €{originalPriceWithDiscount.toFixed(2)}
            </strong>
            <div className={styles.discountDesc}>
              <del> €{originalPrice.toFixed(2)}</del>
              <span>−{discountDesc.discount}%</span>
            </div>
          </>
        );
      default:
        return (
          <strong className={styles.originalPrice}>
            €{originalPrice.toFixed(2)}
          </strong>
        );
    }
  };

  const renderVariantButtons = () => {
    return data.variants.map((variant) => {
      const isOutOfStock = variant.quantity <= 0;

      const isSelected = selectedVariant.size === variant.size;

      const stockText = isOutOfStock ? t('outOfStock') : t('inStock');
      const stockStyle = isOutOfStock ? styles.outStock : styles.inStock;

      return (
        <div
          className={styles.desc}
          key={variant.size}>
          <button
            type="button"
            disabled={isOutOfStock}
            className={`${styles.size} ${isSelected ? styles.active : ''}`}
            onClick={() => handleVariantChange(variant.size)}>
            {variant.size}
            <span className={`${styles.stock} ${stockStyle}`}>{stockText}</span>
          </button>

          <div className={styles.price}>{renderVariantPrice(variant)}</div>
        </div>
      );
    });
  };

  return (
    <div className={styles.productPurchase}>
      <h2 className={`title ${styles.productPurchase__title}`}>{data.title}</h2>

      <div className={styles.productPurchase__select}>
        {t('selectSizeAndQnt')}
      </div>

      <div className={styles.productPurchase__btn}>
        {renderVariantButtons()}
      </div>

      <div className={styles.productPurchase__quantityControls}>
        <div className={styles.label}>{t('quantity')}</div>
        <div className={styles.control}>
          <button
            type="button"
            aria-label={t('decreaseQuantity')}
            className={styles.min}
            onClick={decrement}
            disabled={quantity <= 1}>
            -
          </button>

          <input
            className={styles.counter}
            value={quantity}
            readOnly
            aria-label={t('quantity')}
          />

          <button
            type="button"
            aria-label={t('increaseQuantity')}
            className={styles.max}
            onClick={increment}
            disabled={
              quantity >= selectedVariant.quantity ||
              selectedItemsData.length === 0
            }>
            +
          </button>
        </div>
      </div>

      <div className={styles.divider}></div>

      <h3 className={styles.notice}>
        {t('selectedVariants')} ({selectedItemsData.length})
      </h3>

      <ProductSelectedPurchaseList
        selectedItemsData={selectedItemsData}
        total={total}
        removeItemFromTheList={removeItemFromTheList}
      />

      <Button
        type="primary"
        disabled={!selectedItemsData.length}
        onClick={handleAddToCart}
        className={styles.addToCart}
        icon={<PiShoppingCart />}>
        {t('addToCart')}
      </Button>
    </div>
  );
};
