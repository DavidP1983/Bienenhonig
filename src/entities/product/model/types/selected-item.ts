import { DiscountDescription, Variants } from '.';

export type SelectedItemDescription = {
  variant: Variants;
  discountDesc: DiscountDescription;
  quantityPrice: number;
  totalPrice: number;
  size: string;
  quantity: number;
};
