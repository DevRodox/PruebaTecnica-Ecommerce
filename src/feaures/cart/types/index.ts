import type { Cart, CartItem, Product } from '../../../shared/types';

export interface CartState extends Cart {
  loading: boolean;
  error: string | null;
}

export interface CartItemProps {
  item: CartItem;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
}

export interface CartSummaryProps {
  cart: Cart;
  onCheckout?: () => void;
}

export interface AddToCartPayload {
  product: Product;
  quantity?: number;
}

export interface UpdateQuantityPayload {
  productId: number;
  quantity: number;
}

export type { Cart, CartItem, Product };