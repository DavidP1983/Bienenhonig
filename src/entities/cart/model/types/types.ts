import type { DiscountDescription, Variants } from '@/entities/product';
import type { CloudinaryImage } from '@/shared/types/types';

export type TCartOrder = {
  id: string;
  productId: string;
  seller: string;
  sellerId: string;
  image: CloudinaryImage[];
  title: string;
  variant: Variants;
  discountDesc: DiscountDescription;
  quantityPrice: number;
  totalPrice: number;
  size: string;
  quantity: number;
};

export type OrderItemProductData = Pick<
  TCartOrder,
  'image' | 'title' | 'seller'
>;
