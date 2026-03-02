import type { Product } from './database';

export interface OrderDetails {
  product: Product;
  quantity: number;
  customerName: string;
  phoneNumber: string;
  address: string;
  note?: string;
}
