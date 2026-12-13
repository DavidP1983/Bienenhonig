import type { CloudinaryImage } from '@/shared/types/types';
import type { DiscountPercent, QuantityDiscount } from './discount';
import type { HoneyGuideAttributes } from './honey-guide';
import type { SellerContact } from './seller-contact';
import type { Variants } from './variants';

type Description = {
  producer: string;
  color: string;
  origin: string;
  text: string;
};

export interface Product {
  _id: string;
  sellerId: string;
  sellerName: string;
  sellerEmail: string;
  contacts: SellerContact[];
  categoryId: string;
  title: string;
  slug: string;
  description: Description;
  images: CloudinaryImage[];
  variants: Variants[];
  discountPercent: DiscountPercent;
  quantityDiscount?: QuantityDiscount;
  honeyGuide?: HoneyGuideAttributes;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// isActive - продавец временно снял товар с продажи.
// slug - удобный уникальный идентификатор для URL
