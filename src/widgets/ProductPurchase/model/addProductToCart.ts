import { useCartOrderStore } from '@/entities/cart';
import type { Product, SelectedItemDescription } from '@/entities/product';

type AddProductToCartParams = {
  product: Product;
  selectedItems: SelectedItemDescription[];
};

export const addProductToCart = ({
  product,
  selectedItems,
}: AddProductToCartParams) => {
  if (!selectedItems.length) {
    return { success: false, reason: 'empty' as const };
  }

  const unavailableItem = selectedItems.find((item) => {
    const variant = product.variants.find(
      (variant) => variant.size === item.size
    );
    return !variant || item.quantity > variant.quantity;
  });

  if (unavailableItem) {
    return { success: false, reason: 'insufficient-stock' as const };
  }

  const cartItems = selectedItems.map((item) => ({
    ...item,
    id: crypto.randomUUID(),
    productId: product._id,
    sellerId: product.sellerId,
    seller: product.sellerName,
    image: product.images,
    title: product.title,
  }));

  useCartOrderStore.getState().getCartOrder(cartItems);

  return { success: true };
};
