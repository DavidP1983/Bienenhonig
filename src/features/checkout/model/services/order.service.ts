import { ordersApi } from '../../api/orders.api';
import type { CreateOrderPayload } from '../types/types';

export const orderService = {
  placeOrder: (payload: CreateOrderPayload, idempotencyKey: string) =>
    ordersApi.placeOrder(payload, idempotencyKey),
};
