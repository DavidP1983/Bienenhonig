export type SellerContactType = 'facebook' | 'whatsapp' | 'telegram' | 'email';

export interface SellerContact {
  type: SellerContactType;
  value: string;
}
