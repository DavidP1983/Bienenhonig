import type { CloudinaryImage } from '@/shared/types/types';

export type WishlistVariant = {
  price: number;
};

export type Wishlist = {
  _id: string;
  title: string;
  images: CloudinaryImage[];
  variants: WishlistVariant[];
};
