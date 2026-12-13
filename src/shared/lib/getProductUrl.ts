export const getProductUrl = (productId: string, size?: string) => {
  const url = `/products/${productId}`;

  return size ? `${url}?size=${encodeURIComponent(size)}` : url;
};
