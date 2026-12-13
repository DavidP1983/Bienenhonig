import { ticketApi } from '../../api/ticket.api';
import type { SupportFormValues } from '../types/types';

export const ticketService = {
  createTicker: (data: SupportFormValues) => ticketApi.createTicket(data),
};
