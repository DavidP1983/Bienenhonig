import { OrderItemDescription } from './components/OrderItemDescription';
import { OrderItemDetails } from './components/OrderItemDetails';
import { OrderItemDiscount } from './components/OrderItemDiscount';
import { OrderItemPrice } from './components/OrderItemPrice';
import { OrderItemProductInfo } from './components/OrderItemProductInfo';
import { OrderItemRemove } from './components/OrderItemRemove';
import { OrderItemRoot } from './components/OrderItemRoot';

export const OrderItem = {
  Root: OrderItemRoot,
  Description: OrderItemDescription,
  ProductInfo: OrderItemProductInfo,
  Details: OrderItemDetails,
  Price: OrderItemPrice,
  Discount: OrderItemDiscount,
  Remove: OrderItemRemove,
};
