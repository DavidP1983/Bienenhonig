export type DiscountPercent = 0 | 5 | 10 | 15;

export type QuantityDiscount = {
  minQuantity: number;
  discountPercent: Exclude<DiscountPercent, 0>;
};

export type DiscountDescription = {
  discount: number;
  discountType: 'regular' | 'quantity' | null;
  hasDiscount: boolean;
};
