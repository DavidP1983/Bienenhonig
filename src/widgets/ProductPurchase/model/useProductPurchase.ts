import type { Variants } from '@/entities/product';
import { useEffect, useState } from 'react';

/* Ленивая загрузка */
const getInitialVariant = (
  variants: Variants[],
  size?: string
): Variants | undefined => {
  return variants.find((variant) => variant.size === size) ?? variants[0];
};

export const useProductPurchase = (
  firstAvailableVariant: Variants[],
  size?: string
) => {
  const [selectedVariantSize, setSelectedVariantSize] = useState<
    string | undefined
  >(() => getInitialVariant(firstAvailableVariant, size)?.size);

  // const [quantity, setQuantity] = useState(1);
  const [selectedItems, setSelectedItems] = useState<
    { size: string; quantity: number }[]
  >([]);

  /* Синхронизация выбранного варианта с актуальным variants, а так же при получении новых данных */
  useEffect(() => {
    const currentVariant = firstAvailableVariant.find(
      (variant) => variant.size === selectedVariantSize
    );

    if (currentVariant) return;

    setSelectedVariantSize(
      getInitialVariant(firstAvailableVariant, size)?.size
    );
    // setQuantity(1);
  }, [firstAvailableVariant, size, selectedVariantSize]);

  const selectedVariant =
    firstAvailableVariant.find(
      (variant) => variant.size === selectedVariantSize
    ) ?? getInitialVariant(firstAvailableVariant, size);

  const quantity =
    selectedItems.find((item) => item.size === selectedVariant?.size)
      ?.quantity ?? 1;

  /* Ф-ия по добавления выбранного варианта в список*/
  const handleVariantChange = (size: string) => {
    /* Выбираем из всех полученных вариантов, тот который совпал с выбранным размером*/
    const variant = firstAvailableVariant.find((item) => item.size === size);

    if (!variant || variant.quantity <= 0) {
      return;
    }

    const existingItem = selectedItems.find(
      (item) => item.size === variant.size
    );

    /* Не даем счетчику выбрать больше quantity чем в DB*/
    const nextQuantity = Math.min(
      existingItem?.quantity ?? 1,
      variant.quantity
    );

    setSelectedVariantSize(variant.size);
    // setQuantity(nextQuantity);

    /* Если у нас еще нет в нашем состоянии элемента  то добавляем его с начальным значением счетчика 1*/
    if (!existingItem) {
      setSelectedItems((prev) => [
        ...prev,
        { size: variant.size, quantity: nextQuantity },
      ]);
      /* Во избежания добавления лишних значением счетчика другому элементу в нашем состоянии */
    } else if (existingItem.quantity !== nextQuantity) {
      setSelectedItems((prev) =>
        prev.map((item) =>
          item.size === variant.size
            ? { ...item, quantity: nextQuantity }
            : item
        )
      );
    }
  };

  /* Обновляем кол-во определенного size*/
  const updateSelectedQuantity = (size: string, nextQuantity: number) => {
    setSelectedItems((prev) =>
      prev.map((item) =>
        item.size === size ? { ...item, quantity: nextQuantity } : item
      )
    );
  };

  const decrement = () => {
    if (!selectedVariant) return;

    const nextQuantity = Math.max(1, quantity - 1);

    // setQuantity(nextQuantity);
    updateSelectedQuantity(selectedVariant.size, nextQuantity);
  };

  const increment = () => {
    if (!selectedVariant || selectedVariant.quantity <= 0) {
      return;
    }

    const nextQuantity = Math.min(selectedVariant.quantity, quantity + 1);

    // setQuantity(nextQuantity);
    updateSelectedQuantity(selectedVariant.size, nextQuantity);
  };

  /*Удаление товаров из списка*/
  const removeItemFromTheList = (itemSize: string) => {
    const updatedItems = selectedItems.filter(
      (selected) => selected.size !== itemSize
    );
    setSelectedItems(updatedItems);
    if (updatedItems.length === 0) {
      // setQuantity(1);
      setSelectedVariantSize(
        getInitialVariant(firstAvailableVariant, size)?.size
      );
    }
  };

  /* Очистка листа от выбранных товаров после их добавления в корзину */
  const removeAllItemsAfterAddToCart = () => {
    setSelectedItems([]);
    // setQuantity(1);
    setSelectedVariantSize(
      getInitialVariant(firstAvailableVariant, size)?.size
    );
  };

  return {
    selectedVariant,
    quantity,
    handleVariantChange,
    selectedItems,
    decrement,
    increment,
    removeItemFromTheList,
    removeAllItemsAfterAddToCart,
  };
};
