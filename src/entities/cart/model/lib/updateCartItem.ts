import { getVariantPrice } from '@/entities/product';
import type { TCartOrder } from '../types/types';

export const updateCartItem = (
  existingItem: TCartOrder,
  newItem: TCartOrder
): TCartOrder => {
  const quantity = existingItem.quantity + newItem.quantity;

  const { discountDesc, quantityPrice, totalPrice } = getVariantPrice(
    existingItem.variant,
    quantity
  );

  return {
    ...existingItem,
    quantity,
    discountDesc,
    quantityPrice,
    totalPrice,
  };
};
