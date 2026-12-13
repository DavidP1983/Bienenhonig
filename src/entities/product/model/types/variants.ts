import type { DiscountPercent, QuantityDiscount } from './discount';

export type Variants = {
  size: string;
  price: number;
  quantity: number;
  discountPercent: DiscountPercent;
  quantityDiscount?: QuantityDiscount;
};
