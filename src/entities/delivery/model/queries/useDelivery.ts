import { useQuery } from '@tanstack/react-query';
import { deliveryService } from '../services/delivery.service';
import { deliveryKeys } from './queryKeys';

export const useDelivery = (enabled = true) => {
  return useQuery({
    queryKey: deliveryKeys.price(),
    queryFn: ({ signal }) => deliveryService.getDeliveryPrice(signal),
    enabled,
  });
};
