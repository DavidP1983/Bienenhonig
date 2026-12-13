export type {
  DiscountDescription,
  DiscountPercent,
  HoneyFlavorPreference,
  HoneyGuideAttributes,
  HoneyRecommendedUse,
  Product,
  QuantityDiscount,
  SelectedItemDescription,
  SellerContact,
  SellerContactType,
  Variants,
} from './model/types/index';

export { getDiscountDescription } from './lib/getDiscountDescription';
export { getHoneyGuideMatch } from './lib/getHoneyGuideMatch';
export { getVariantPrice } from './lib/getVariantPrice';
export { matchHoneyGuideProducts } from './lib/matchHoneyGuideProducts';
export { productKeys } from './model/queries/queryKeys';
export { useBestSeller } from './model/queries/useBestSeller';
export { useProductById } from './model/queries/useProductById';
export { useProducts } from './model/queries/useProducts';
export { useRelatedProducts } from './model/queries/useRelatedProducts';
export { productService } from './model/services/product.service';
export { HoneyGuideExplanation } from './ui/HoneyGuideExplanation/HoneyGuideExplanation';
export { ProductCard } from './ui/ProductCard/ProductCard';
export { ProductDetailsContent } from './ui/ProductDetailsContent/ProductDetailsContent';
export { SellerContacts } from './ui/SellerContacts/SellerContacts';
